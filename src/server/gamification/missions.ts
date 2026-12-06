import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { lessonContentSchema } from "@/lib/schemas/course";
import { missionOf } from "@/server/lessonflow/service";
import { localDay } from "./badge-rules";
import { REVIEW_AFTER_DAYS, WORKDAY_MINUTES } from "./config";
import { mergeResults, recordEvent, type EngineResult } from "./engine";
import { prismaStore } from "./store";

// Missions in real work, the time saver and the review question (spec 4 + 2 "Efter modulet").

interface Owner {
  userId: string;
  organizationId: string;
}

export type MissionResult =
  | { ok: true; gamification: EngineResult; minutesThisMonth: number }
  | { ok: false; error: "NOT_FOUND" | "NOT_COMPLETED" | "ALREADY" };

export async function getMission(db: PrismaClient, owner: Owner, moduleSlug: string) {
  const mod = await db.courseModule.findUnique({
    where: { slug: moduleSlug },
    select: { id: true, slug: true, nr: true, title: true, mission: true, level: { select: { course: { select: { slug: true, toolName: true } } } } },
  });
  const mission = missionOf(mod?.mission);
  if (!mod || !mission) return null;
  const [done, checkIn] = await Promise.all([
    db.activityEvent.count({ where: { userId: owner.userId, type: "MODULE_COMPLETED", dedupeKey: `module:${mod.id}` } }),
    db.missionCheckIn.findUnique({ where: { userId_organizationId_moduleId: { ...owner, moduleId: mod.id } }, select: { outcome: true, minutesSaved: true, createdAt: true } }),
  ]);
  return { module: { id: mod.id, slug: mod.slug, nr: mod.nr, title: mod.title }, course: mod.level.course, mission, moduleCompleted: done > 0, checkIn };
}

export async function submitMission(
  db: PrismaClient,
  owner: Owner,
  input: { moduleSlug: string; outcome: "good" | "okay" | "failed"; minutesSaved: number; note?: string },
): Promise<MissionResult> {
  const m = await getMission(db, owner, input.moduleSlug);
  if (!m) return { ok: false, error: "NOT_FOUND" };
  if (!m.moduleCompleted) return { ok: false, error: "NOT_COMPLETED" };
  if (m.checkIn) return { ok: false, error: "ALREADY" };
  try {
    await db.missionCheckIn.create({
      data: { ...owner, moduleId: m.module.id, outcome: input.outcome, minutesSaved: input.minutesSaved, note: input.note?.trim() || null },
    });
  } catch {
    return { ok: false, error: "ALREADY" };
  }
  const store = prismaStore(db);
  const results = [
    await recordEvent(store, owner, "MISSION_COMPLETED", { moduleId: m.module.id, moduleSlug: m.module.slug, xp: m.mission.xp, outcome: input.outcome }, `mission:${m.module.id}`),
  ];
  if (input.minutesSaved > 0) {
    results.push(await recordEvent(store, owner, "TIME_SAVED", { minutes: input.minutesSaved, moduleSlug: m.module.slug }, `time:${m.module.id}`));
  }
  return { ok: true, gamification: mergeResults(results)!, minutesThisMonth: (await getTimeSaver(db, owner)).minutes };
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

async function questionFor(db: PrismaClient, key: string) {
  const [lessonSlug, idx] = key.split("#");
  const lesson = lessonSlug ? await db.courseLesson.findUnique({ where: { slug: lessonSlug }, select: { title: true, content: true } }) : null;
  const parsed = lessonContentSchema.safeParse(lesson?.content);
  const q = parsed.success ? parsed.data.flow?.quiz[Number(idx)] : undefined;
  return q && lesson ? { lessonTitle: lesson.title, ...q } : null;
}

/** The review question that is due (dashboard card), without the answer. */
export async function getDueReview(db: PrismaClient, owner: Owner, now = new Date()) {
  const r = await db.reviewPrompt.findFirst({
    where: { ...owner, answeredAt: null, dueAt: { lte: now } },
    orderBy: { dueAt: "asc" },
    select: { id: true, questionKey: true, module: { select: { title: true } } },
  });
  if (!r) return null;
  const q = await questionFor(db, r.questionKey);
  return q ? { id: r.id, moduleTitle: r.module.title, question: q.question, options: q.options } : null;
}

export type ReviewAnswer =
  | { ok: true; correct: boolean; explanation?: string; gamification: EngineResult | null }
  | { ok: false; error: "NOT_FOUND" };

/** Review answers never fail: a wrong answer shows the explanation and can be tried again; XP once answered right. */
export async function answerReview(db: PrismaClient, owner: Owner, reviewId: string, chosen: number): Promise<ReviewAnswer> {
  const r = await db.reviewPrompt.findFirst({ where: { id: reviewId, ...owner }, select: { id: true, questionKey: true, answeredAt: true } });
  const q = r ? await questionFor(db, r.questionKey) : null;
  if (!r || !q) return { ok: false, error: "NOT_FOUND" };
  const correct = q.correctIndex === chosen;
  if (!correct) return { ok: true, correct, explanation: q.explanation, gamification: null };
  await db.reviewPrompt.updateMany({ where: { id: r.id, answeredAt: null }, data: { answeredAt: new Date(), correct: true } });
  const g = await recordEvent(prismaStore(db), owner, "REVIEW_ANSWERED", { reviewId: r.id }, `review:${r.id}`);
  return { ok: true, correct, gamification: g };
}

/**
 * Daily job: modules completed REVIEW_AFTER_DAYS ago that have no review row yet get one (safety net for completions
 * recorded before scheduling existed). Returns how many rows it created. Due rows show on the dashboard.
 */
export async function scheduleDueReviews(db: PrismaClient, now = new Date()) {
  const before = new Date(now.getTime() - REVIEW_AFTER_DAYS * 86_400_000);
  const events = await db.activityEvent.findMany({ where: { type: "MODULE_COMPLETED", createdAt: { lte: before }, organizationId: { not: null } }, select: { userId: true, organizationId: true, payload: true } });
  let created = 0;
  for (const e of events) {
    const moduleId = (e.payload as { moduleId?: unknown }).moduleId;
    if (typeof moduleId !== "string" || !e.organizationId) continue;
    const mod = await db.courseModule.findUnique({ where: { id: moduleId }, select: { mission: true } });
    const pick = missionOf(mod?.mission)?.reviewQuestionIds[0];
    if (!pick) continue;
    const r = await db.reviewPrompt.createMany({ data: [{ userId: e.userId, organizationId: e.organizationId, moduleId, questionKey: pick, dueAt: now }], skipDuplicates: true });
    created += r.count;
  }
  return created;
}
