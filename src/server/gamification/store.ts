import "server-only";
import { Prisma, type PrismaClient } from "@/generated/prisma/client";
import { localDay, type FactSource } from "./badge-rules";
import type { Actor, GamificationStore } from "./engine";
import { catalogText, SANDBOX_ONLY_BADGES } from "@/server/gamification/catalog";

// Prisma implementation of the engine's store. Idempotency comes from the unique keys:
// activity_event (userId, dedupeKey), xp_entry (userId, sourceKey), user_badge (userId, badgeId).

const isUnique = (e: unknown) => e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002";
const ACTIVITY_WINDOW_DAYS = 400;

export function prismaStore(db: PrismaClient, now: () => Date = () => new Date()): GamificationStore {
  return {
    async insertEvent(actor, event, dedupeKey) {
      try {
        await db.activityEvent.create({
          data: {
            userId: actor.userId,
            organizationId: actor.organizationId,
            departmentId: actor.departmentId ?? null,
            type: event.type,
            payload: event.payload as Prisma.InputJsonObject,
            dedupeKey,
          },
        });
        return true;
      } catch (e) {
        if (isUnique(e)) return false;
        throw e;
      }
    },

    async grantXp(actor, grants) {
      let paid = 0;
      for (const g of grants) {
        try {
          await db.xpEntry.create({ data: { userId: actor.userId, organizationId: actor.organizationId, departmentId: actor.departmentId ?? null, ...g } });
          paid += g.amount;
        } catch (e) {
          if (!isUnique(e)) throw e;
        }
      }
      return paid;
    },

    activeBadges: async () => (await db.badge.findMany({ where: { active: true, id: { notIn: [...SANDBOX_ONLY_BADGES] } }, orderBy: { sortOrder: "asc" }, select: { id: true, name: true, description: true, icon: true, tier: true, active: true } })).map(catalogText),

    async unlockedIds(userId) {
      const rows = await db.userBadge.findMany({ where: { userId }, select: { badgeId: true } });
      return new Set(rows.map((r) => r.badgeId));
    },

    async unlock(actor, badgeId) {
      try {
        await db.userBadge.create({ data: { userId: actor.userId, badgeId, organizationId: actor.organizationId } });
        return true;
      } catch (e) {
        if (isUnique(e)) return false;
        throw e;
      }
    },

    async setProgress(userId, badgeId, current, target) {
      await db.badgeProgress.upsert({ where: { userId_badgeId: { userId, badgeId } }, create: { userId, badgeId, current, target }, update: { current, target } });
    },

    async badgeShare(badgeId) {
      const [have, learners] = await Promise.all([
        db.userBadge.count({ where: { badgeId } }),
        db.activityEvent.groupBy({ by: ["userId"], _count: { _all: true } }).then((r) => r.length),
      ]);
      return learners ? Math.max(1, Math.round((have / learners) * 100)) : 100;
    },

    facts: (actor) => prismaFacts(db, actor, now),
  };
}

export function prismaFacts(db: PrismaClient, actor: Actor, now: () => Date = () => new Date()): FactSource {
  const userId = actor.userId;
  const slugsOf = async (type: "MODULE_COMPLETED" | "COURSE_COMPLETED", key: string) => {
    const rows = await db.activityEvent.findMany({ where: { userId, type }, select: { payload: true } });
    return rows.map((r) => (r.payload as Record<string, unknown>)[key]).filter((v): v is string => typeof v === "string");
  };
  return {
    countEvents: (type, match) =>
      db.activityEvent.count({ where: { userId, type, ...(match ? { payload: { path: [match.key], equals: match.value } } : {}) } }),
    async activityDays() {
      const since = new Date(now().getTime() - ACTIVITY_WINDOW_DAYS * 86_400_000);
      const rows = await db.activityEvent.findMany({ where: { userId, createdAt: { gte: since }, type: { not: "LOGIN" } }, select: { createdAt: true } });
      return [...new Set(rows.map((r) => localDay(r.createdAt)))];
    },
    minutesSaved: () => db.missionCheckIn.aggregate({ where: { userId }, _sum: { minutesSaved: true } }).then((r) => r._sum.minutesSaved ?? 0),
    totalXp: () => db.xpEntry.aggregate({ where: { userId }, _sum: { amount: true } }).then((r) => r._sum.amount ?? 0),
    async onboardingDone() {
      if ((await db.activityEvent.count({ where: { userId, type: "ONBOARDING_DONE" } })) > 0) return true;
      return (await db.workProfile.count({ where: { userId, completedAt: { not: null } } })) > 0;
    },
    certificates: () => db.certificate.count({ where: { userId } }),
    completedModules: () => slugsOf("MODULE_COMPLETED", "moduleSlug"),
    completedCourses: () => slugsOf("COURSE_COMPLETED", "courseSlug"),
    today: () => localDay(now()),
  };
}
