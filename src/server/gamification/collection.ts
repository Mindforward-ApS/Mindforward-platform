import { cache } from "react";
import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { badgeRules } from "./badge-rules";
import { levelProgress } from "./config";
import { catalogText, SANDBOX_ONLY_BADGES } from "@/server/gamification/catalog";

// The badge collection (spec 5.4): all active badges in catalogue order, unlocked or locked with a hint, progress where
// it makes sense ("42 / 60 min") and the unlock date. Hidden badges stay a secret until they are unlocked.
export interface CollectionBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: "COMMON" | "RARE";
  unlocked: boolean;
  unlockedAt: Date | null;
  progress: { current: number; target: number; unit: string } | null;
}

export async function getBadgeCollection(db: PrismaClient, userId: string): Promise<CollectionBadge[]> {
  const [badges, mine, progress] = await Promise.all([
    db.badge.findMany({ where: { active: true, id: { notIn: [...SANDBOX_ONLY_BADGES] } }, orderBy: { sortOrder: "asc" } }),
    db.userBadge.findMany({ where: { userId }, select: { badgeId: true, unlockedAt: true } }),
    db.badgeProgress.findMany({ where: { userId }, select: { badgeId: true, current: true, target: true } }),
  ]);
  const got = new Map(mine.map((m) => [m.badgeId, m.unlockedAt]));
  const prog = new Map(progress.map((p) => [p.badgeId, p]));
  return badges.map(catalogText).map((b) => {
    const unlockedAt = got.get(b.id) ?? null;
    const secret = b.hidden && !unlockedAt;
    const p = prog.get(b.id);
    const rule = badgeRules[b.id];
    const unit = b.id === "sparet-en-time" ? "min" : b.id.includes("traek") || b.id === "ubrudt-kaede" ? "dage" : "";
    return {
      id: b.id,
      name: secret ? "Hemmeligt badge" : b.name,
      description: secret ? "Det finder du selv ud af." : b.description,
      icon: secret ? "Sparkle" : b.icon,
      tier: b.tier,
      unlocked: Boolean(unlockedAt),
      unlockedAt,
      progress: !unlockedAt && rule?.showProgress ? { current: p?.current ?? 0, target: p?.target ?? rule.target, unit } : null,
    };
  });
}

async function getXpSummaryUncached(db: PrismaClient, userId: string) {
  const xp = (await db.xpEntry.aggregate({ where: { userId }, _sum: { amount: true } }))._sum.amount ?? 0;
  const { level, next, pct } = levelProgress(xp);
  return { xp, level: level.title, next: next ? { title: next.title, minXp: next.minXp } : null, pct };
}

/** Once per request (React cache): several parts of a page ask for the same thing (Marco 2026-12-09, speed). */
export const getXpSummary = cache(getXpSummaryUncached);
