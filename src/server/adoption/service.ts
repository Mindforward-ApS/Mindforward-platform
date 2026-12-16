import "server-only";
import { cache } from "react";
import type { PrismaClient } from "@/generated/prisma/client";
import type { AdoptionWeek } from "@/lib/adoption-step";
import { lastWeeks, weekAnswers, weekStartOf, type Usage } from "./week";

// AI-adoption measure (Marco 2026-12-10): a small weekly quiz of four questions, starting with "Har du brugt AI i dit
// arbejde denne uge?" and ending with a short free text. The free text is the employee's own words: never shown to admins.
// It is one row in Til dig on the dashboard until this week's answers are in (Marco 2026-12-16; was a card in the
// sidebar). Only companies (BUSINESS) have it. Leaders will only ever see totals, never one person's answers.

type Owner = { userId: string; organizationId: string };

export type Applied = "YES" | "SOME" | "NO";
export type Learned = "MANY" | "ONE" | "NONE";

/** This week's answers for the check-in row in Til dig (the free text itself never leaves the server here). */
export type AdoptionSummary = AdoptionWeek;

export const getAdoption = cache(async (db: PrismaClient, userId: string, organizationId: string, now = new Date()): Promise<AdoptionSummary> => {
  const weekStart = weekStartOf(now);
  const rows = await db.aiAdoptionCheckIn.findMany({ where: { userId, organizationId, weekStart }, select: { weekStart: true, usage: true, applied: true, learnedNew: true, note: true } });
  return weekAnswers(rows, weekStart);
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

export interface OrgAdoptionWeek {
  weekStart: string;
  answered: number;
  usedAi: number;
}
export interface OrgAdoption {
  members: number;
  thisWeek: { answered: number; usedAi: number; applied: number; learnedNew: number };
  weeks: OrgAdoptionWeek[];
}

/** Totals for the admin dashboard (Marco 2026-12-11). Only counts, never one person's answers or text. */
export async function getOrgAdoption(db: PrismaClient, organizationId: string, members: number, now = new Date(), n = 8): Promise<OrgAdoption> {
  const weeks = lastWeeks(now, n);
  const rows = await db.aiAdoptionCheckIn.findMany({ where: { organizationId, weekStart: { in: weeks } }, select: { weekStart: true, usage: true, applied: true, learnedNew: true } });
  const cur = rows.filter((r) => r.weekStart === weeks[0]);
  return {
    members,
    thisWeek: {
      answered: cur.length,
      usedAi: cur.filter((r) => r.usage !== "NOT_YET").length,
      applied: cur.filter((r) => r.applied === "YES" || r.applied === "SOME").length,
      learnedNew: cur.filter((r) => r.learnedNew === "MANY" || r.learnedNew === "ONE").length,
    },
    weeks: [...weeks].reverse().map((w) => {
      const ws = rows.filter((r) => r.weekStart === w);
      return { weekStart: w, answered: ws.length, usedAi: ws.filter((r) => r.usage !== "NOT_YET").length };
    }),
  };
}
