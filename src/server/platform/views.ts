import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";

// Read models for the platform screens that are not part of the new courses' own read models (src/server/kurser).
// Only the signed-in learner's own data in their active organization; nothing is compared with colleagues.

interface Owner {
  userId: string;
  organizationId: string;
}

const DAY = 24 * 60 * 60 * 1000;
const dayKey = (d: Date) => d.toISOString().slice(0, 10);

/** Days with learning activity (lessons and exams in the new courses, or finished module attempts): this week's Mon–Sun
 *  and the streak. The old Greb course completions are not read any more (Marco 2026-12-16). */
export async function activityStreak(db: PrismaClient, owner: Owner, now = new Date()) {
  const since = new Date(now.getTime() - 60 * DAY);
  const [attempts, kurser] = await Promise.all([
    db.attempt.findMany({ where: { organizationId: owner.organizationId, userId: owner.userId, completedAt: { gte: since } }, select: { completedAt: true } }),
    // Lessons and exams in the new courses count too (skipped modules and exam draws do not: they are not learning).
    db.kursusFremdrift.findMany({ where: { organizationId: owner.organizationId, userId: owner.userId, completedAt: { gte: since }, NOT: [{ itemId: { startsWith: "skip:" } }, { itemId: { startsWith: "brugt:" } }] }, select: { completedAt: true } }),
  ]);
  const active = new Set([...kurser.map((l) => dayKey(l.completedAt)), ...attempts.flatMap((a) => (a.completedAt ? [dayKey(a.completedAt)] : []))]);
  let streak = 0;
  // Today counts if active; otherwise the streak may still run up to yesterday.
  for (let i = active.has(dayKey(now)) ? 0 : 1; i < 60 && active.has(dayKey(new Date(now.getTime() - i * DAY))); i++) streak++;
  const mondayOffset = (now.getUTCDay() + 6) % 7;
  const week = Array.from({ length: 7 }, (_, i) => active.has(dayKey(new Date(now.getTime() - (mondayOffset - i) * DAY))));
  return { streak, week };
}
