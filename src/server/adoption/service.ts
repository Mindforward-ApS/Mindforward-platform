import "server-only";
import { cache } from "react";
import type { PrismaClient } from "@/generated/prisma/client";
import { getTimeSaver } from "@/server/gamification/missions";
import { lastWeeks, weekStartOf, weeksUsed, type Usage } from "./week";

// AI-adoption measure (Marco 2026-12-10): once a week the employee answers "Har du brugt AI i dit arbejde denne uge?".
// The card in the sidebar shows this week's answer, how many of the last 4 weeks they used AI, and the time saved this
// month. Only companies (BUSINESS) have it. Leaders will only ever see totals, never one person's answers.

type Owner = { userId: string; organizationId: string };

export const ADOPTION_WEEKS = 4;

export type Applied = "YES" | "SOME" | "NO";

export interface AdoptionSummary {
  thisWeek: Usage | null;
  /** Answer to the second question this week; null when not answered (or not asked, after "Ikke endnu"). */
  applied: Applied | null;
  used: number;
  of: number;
  minutesSaved: number;
}

export const getAdoption = cache(async (db: PrismaClient, userId: string, organizationId: string): Promise<AdoptionSummary> => {
  const owner = { userId, organizationId };
  const now = new Date();
  const weeks = lastWeeks(now, ADOPTION_WEEKS);
  const [answers, saver] = await Promise.all([
    db.aiAdoptionCheckIn.findMany({ where: { ...owner, weekStart: { in: weeks } }, select: { weekStart: true, usage: true, applied: true } }),
    getTimeSaver(db, owner, now),
  ]);
  return {
    thisWeek: answers.find((a) => a.weekStart === weeks[0])?.usage ?? null,
    applied: answers.find((a) => a.weekStart === weeks[0])?.applied ?? null,
    used: weeksUsed(answers, weeks),
    of: ADOPTION_WEEKS,
    minutesSaved: saver.minutes,
  };
});

/** Saves (or changes) this week's answer. */
export async function saveAdoption(db: PrismaClient, owner: Owner, usage: Usage, now = new Date()) {
  const weekStart = weekStartOf(now);
  await db.aiAdoptionCheckIn.upsert({
    where: { userId_organizationId_weekStart: { ...owner, weekStart } },
    create: { ...owner, weekStart, usage },
    // A new first answer clears the second; "Ikke endnu" never gets the second question.
    update: { usage, applied: null },
  });
}

/** Saves the second answer for this week. Needs a first answer that is not "Ikke endnu". */
export async function saveApplied(db: PrismaClient, owner: Owner, applied: Applied, now = new Date()): Promise<boolean> {
  const weekStart = weekStartOf(now);
  const r = await db.aiAdoptionCheckIn.updateMany({ where: { ...owner, weekStart, usage: { not: "NOT_YET" } }, data: { applied } });
  return r.count === 1;
}
