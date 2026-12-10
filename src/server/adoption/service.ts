import "server-only";
import { cache } from "react";
import type { PrismaClient } from "@/generated/prisma/client";
import { getTimeSaver } from "@/server/gamification/missions";
import { lastWeeks, weekStartOf, weeksUsed, type Usage } from "./week";

// AI-adoption measure (Marco 2026-12-10): a small weekly quiz of four questions, starting with "Har du brugt AI i dit
// arbejde denne uge?" and ending with a short free text. The free text is the employee's own words: never shown to admins.
// The card in the sidebar shows this week's answer, how many of the last 4 weeks they used AI, and the time saved this
// month. Only companies (BUSINESS) have it. Leaders will only ever see totals, never one person's answers.

type Owner = { userId: string; organizationId: string };

export const ADOPTION_WEEKS = 4;

export type Applied = "YES" | "SOME" | "NO";
export type Learned = "MANY" | "ONE" | "NONE";

export interface AdoptionSummary {
  thisWeek: Usage | null;
  /** Answer to the second question this week; null when not answered (or not asked, after "Ikke endnu"). */
  applied: Applied | null;
  learnedNew: Learned | null;
  /** Whether this week's free-text answer is written (the text itself never leaves the server here). */
  hasNote: boolean;
  used: number;
  of: number;
  minutesSaved: number;
}

export const getAdoption = cache(async (db: PrismaClient, userId: string, organizationId: string): Promise<AdoptionSummary> => {
  const owner = { userId, organizationId };
  const now = new Date();
  const weeks = lastWeeks(now, ADOPTION_WEEKS);
  const [answers, saver] = await Promise.all([
    db.aiAdoptionCheckIn.findMany({ where: { ...owner, weekStart: { in: weeks } }, select: { weekStart: true, usage: true, applied: true, learnedNew: true, note: true } }),
    getTimeSaver(db, owner, now),
  ]);
  return {
    thisWeek: answers.find((a) => a.weekStart === weeks[0])?.usage ?? null,
    applied: answers.find((a) => a.weekStart === weeks[0])?.applied ?? null,
    learnedNew: answers.find((a) => a.weekStart === weeks[0])?.learnedNew ?? null,
    hasNote: Boolean(answers.find((a) => a.weekStart === weeks[0])?.note),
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
    update: { usage, applied: null, learnedNew: null, note: null },
  });
}

/** Saves one of the later answers for this week (2: applied, 3: learnedNew, 4: note). Needs a first answer that is not
 *  "Ikke endnu". */
export async function saveFollowUp(
  db: PrismaClient,
  owner: Owner,
  data: { applied: Applied } | { learnedNew: Learned } | { note: string },
  now = new Date(),
): Promise<boolean> {
  const weekStart = weekStartOf(now);
  const r = await db.aiAdoptionCheckIn.updateMany({ where: { ...owner, weekStart, usage: { not: "NOT_YET" } }, data });
  return r.count === 1;
}
