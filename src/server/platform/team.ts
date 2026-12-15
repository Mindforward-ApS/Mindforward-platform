import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { allEmployees, type EmployeeRow } from "@/server/admin/queries";
import { kursus } from "@/server/kurser/catalog";

// "Mit hold" (company admins): the active employees from the admin read model (status, best score, certificates,
// last activity; never answers or prompt texts) plus forløb progress as counts. Org-scoped on every query.

export type TeamState = "new" | "idle" | "active" | "done";
export interface TeamMember {
  row: EmployeeRow;
  /** Forløb lessons completed, of the lessons that can be opened today (0–100). */
  progress: number;
  /** Whole days since the last activity (module work or a finished lesson); null = never. */
  lastDays: number | null;
  state: TeamState;
}

const DAY = 86_400_000;

export function teamState(status: EmployeeRow["status"], progress: number, lessonsDone: number, lastDays: number | null): TeamState {
  if (status === "CERTIFIED" || progress >= 100) return "done";
  if (status === "NOT_STARTED" && lessonsDone === 0) return "new";
  return lastDays === null || lastDays > 3 ? "idle" : "active";
}

/** Lessons that can be opened today in a course of the new catalog. */
function readyLessons(slug: string): Set<string> {
  const k = kursus(slug);
  return new Set(k ? k.modules.flatMap((m) => m.lessons.filter((l) => l.blocks.length > 0).map((l) => l.id)) : []);
}

export async function listTeam(db: PrismaClient, organizationId: string, now = new Date()): Promise<TeamMember[]> {
  // Progress in the new courses (Marco 2026-12-11): finished lessons from kursus_fremdrift, of the lessons that can be
  // opened today in Forstå AI plus the employee's own tool.
  const [rows, done] = await Promise.all([
    allEmployees(db, organizationId),
    db.kursusFremdrift.findMany({ where: { organizationId, NOT: { itemId: { startsWith: "skip:" } } }, select: { userId: true, itemId: true, completedAt: true } }),
  ]);
  const userIds = await db.membership.findMany({
    where: { organizationId, id: { in: rows.map((r) => r.memberId) } },
    select: { id: true, userId: true },
  });
  const userOf = new Map(userIds.map((m) => [m.id, m.userId]));
  const forstaa = readyLessons("forstaa-ai");
  return rows.map((row) => {
    const userId = userOf.get(row.memberId) ?? "";
    const tool = row.tracks[0]?.name.toLowerCase().replace(/^microsoft 365 /, "").replace(/\s+/g, "") ?? "";
    const open = new Set([...forstaa, ...readyLessons(tool)]);
    const mine = done.filter((d) => d.userId === userId && open.has(d.itemId));
    const progress = open.size ? Math.min(100, Math.round((mine.length / open.size) * 100)) : 0;
    const lastDone = mine.reduce<Date | null>((a, d) => (!a || d.completedAt > a ? d.completedAt : a), null);
    const last = [row.lastActivityAt, lastDone].filter((d): d is Date => d instanceof Date).sort((a, b) => b.getTime() - a.getTime())[0];
    const lastDays = last ? Math.max(0, Math.floor((now.getTime() - last.getTime()) / DAY)) : null;
    return { row, progress, lastDays, state: teamState(row.status, progress, mine.length, lastDays) };
  });
}
