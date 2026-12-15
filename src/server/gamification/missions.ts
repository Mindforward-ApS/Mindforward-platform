import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { localDay } from "./badge-rules";
import { WORKDAY_MINUTES } from "./config";

// The time saver (gamification v1). Missions and the review question were built on the old Greb courses in the
// database (course_module/course_lesson); the new file-based courses (content/kurser) have neither, so both are retired
// until they are ported (Marco 2026-12-16). The time saver only reads MissionCheckIn rows, never the old course tables.

interface Owner {
  userId: string;
  organizationId: string;
}

/** Time saved this calendar month (Copenhagen time), from mission check-ins. Stored per row, so it can be summed per
 * org and department later. */
export async function getTimeSaver(db: PrismaClient, owner: Owner, now = new Date()) {
  const [y, m] = localDay(now).split("-").map(Number) as [number, number];
  // Start of the month in Copenhagen ≈ UTC midnight minus up to 2 h; a day of slack, then filter by local day.
  const from = new Date(Date.UTC(y, m - 1, 1) - 86_400_000);
  const rows = await db.missionCheckIn.findMany({ where: { ...owner, createdAt: { gte: from } }, select: { minutesSaved: true, createdAt: true } });
  const prefix = `${y}-${String(m).padStart(2, "0")}`;
  const minutes = rows.filter((r) => localDay(r.createdAt).startsWith(prefix)).reduce((s, r) => s + r.minutesSaved, 0);
  return { minutes, workdays: Math.round((minutes / WORKDAY_MINUTES) * 10) / 10 };
}
