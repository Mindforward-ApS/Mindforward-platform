import { cache } from "react";
import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { audioSentences, roleHookFor, type LearnFormat, type ReadDepth } from "@/lib/lesson-flow";
import { lessonContentSchema, missionSchema, type LessonFlow, type Mission } from "@/lib/schemas/course";
import { LAB_KURSER } from "@/components/platform/kurser/lab-kurser";
import { demoCourse } from "@/server/courses/demo-forloeb";
import { deriveFlow } from "./derive";
import { levelProgress, REVIEW_AFTER_DAYS } from "@/server/gamification/config";
import { mergeResults, recordEvent, type Actor, type EngineResult } from "@/server/gamification/engine";
import { prismaFacts, prismaStore } from "@/server/gamification/store";
import { workdayStreak } from "@/server/gamification/badge-rules";

// Lesson flow v2 (Marco 2026-12-06): read model for the four-step lesson and what happens when it is completed.
// Progress stays per user + org (CourseLessonCompletion); XP, badges and events go through the gamification engine.

export interface Owner {
  userId: string;
  organizationId: string;
}

const READY = "READY";

/** Client-safe flow: quiz without correctIndex/explanations, exercise without system prompt and fallbacks. */
export interface FlowView {
  ref: LessonRef;
  course: { slug: string; toolName: string; href: string };
  module: { slug: string; nr: number; title: string; id: string; hasMission: boolean; href: string };
  lesson: { slug: string; title: string; minutes: number; completed: boolean };
  position: number;
  total: number;
  prevHref: string | null;
  nextHref: string | null;
  nextTitle: string | null;
  missionHref: string;
  missionTitle: string | null;
  roleHook: string;
  content: LessonFlow["content"];
  audio: string[];
  video: LessonFlow["video"] | null;
  tutorLines: LessonFlow["tutorLines"];
  practice: {
    id: string;
    instruction: string;
    parts: LessonFlow["practice"]["parts"];
    requiredParts: string[];
    minSends: number;
    blockedReason: string;
    tips: Record<string, string>;
    success: string;
  };
  quiz: { question: string; options: string[] }[];
}

export interface HudData {
  xp: number;
  level: { nr: number; title: string };
  next: { title: string; minXp: number } | null;
  pct: number;
  streak: number;
  badges: { unlocked: number; total: number };
}

export interface Preferences {
  learnFormat: LearnFormat;
  readDepth: ReadDepth;
  ttsRate: number;
  largeText: boolean;
  highContrast: boolean;
  dyslexia: boolean;
  calm: boolean;
}

export const DEFAULT_PREFERENCES: Preferences = { learnFormat: "read", readDepth: "short", ttsRate: 1, largeText: false, highContrast: false, dyslexia: false, calm: false };

async function getPreferencesUncached(db: PrismaClient, userId: string): Promise<Preferences> {
  const p = await db.learnerPreference.findUnique({ where: { userId } });
  if (!p) return DEFAULT_PREFERENCES;
  const learnFormat = (["read", "watch", "listen"] as const).find((f) => f === p.learnFormat) ?? "read";
  const readDepth = (["bullets", "short", "long"] as const).find((d) => d === p.readDepth) ?? "short";
  return { learnFormat, readDepth, ttsRate: p.ttsRate, largeText: p.largeText, highContrast: p.highContrast, dyslexia: p.dyslexia, calm: p.calm };
}

export async function savePreferences(db: PrismaClient, userId: string, patch: Partial<Preferences>): Promise<Preferences> {
  await db.learnerPreference.upsert({ where: { userId }, create: { userId, ...DEFAULT_PREFERENCES, ...patch }, update: patch });
  return getPreferences(db, userId);
}

async function getHudUncached(db: PrismaClient, userId: string): Promise<HudData> {
  const facts = prismaFacts(db, { userId, organizationId: null });
  const [xp, days, unlocked, total] = await Promise.all([
    facts.totalXp(),
    facts.activityDays(),
    db.userBadge.count({ where: { userId, badge: { active: true } } }),
    db.badge.count({ where: { active: true, hidden: false } }),
  ]);
  const { level, next, pct } = levelProgress(xp);
  return { xp, level: { nr: level.nr, title: level.title }, next: next ? { title: next.title, minXp: next.minXp } : null, pct, streak: workdayStreak(days, facts.today()), badges: { unlocked, total } };
}

const lessonSelect = {
  id: true,
  slug: true,
  title: true,
  minutes: true,
  status: true,
  content: true,
  module: {
    select: {
      id: true,
      slug: true,
      nr: true,
      title: true,
      status: true,
      mission: true,
      lessons: { orderBy: { sortOrder: "asc" as const }, select: { id: true, slug: true, status: true, title: true } },
      level: { select: { courseId: true, course: { select: { id: true, slug: true, toolName: true } } } },
    },
  },
} as const;

export type FlowLookup = { kind: "ok"; view: FlowView } | { kind: "none" };

/** Which lesson the client talks about: a real lesson (DB slug) or one of the example courses on Kurser. */
export type LessonRef = { kind: "db"; slug: string } | { kind: "demo"; spor: string; nr: number };

const DEMO_TOOL = "Claude";

/** The lesson's flow: its own `flow`, or one built from its text, exercise and check question (all Kurser lessons). */
function flowFromContent(content: unknown, title: string, toolName: string): LessonFlow | null {
  const parsed = lessonContentSchema.safeParse(content);
  if (!parsed.success) return null;
  const c = parsed.data;
  return c.flow ?? deriveFlow({ title, toolName, know: c.know, tryIt: { text: c.tryIt.text, prefill: c.tryIt.prefill }, quiz: c.quiz });
}

function demoFlow(spor: string, nr: number) {
  const demo = demoCourse(spor);
  const card = LAB_KURSER.find((k) => k.slug === spor);
  const l = demo?.lessons[nr - 1];
  if (!demo || !card || !l) return null;
  const flow = deriveFlow({ title: l.t, toolName: DEMO_TOOL, know: [...l.know], tryIt: { text: demo.tryIt }, quiz: { question: l.q, options: [...l.opts], correctIndex: l.a } });
  return { demo, card, lesson: l, flow };
}

function toView(flow: LessonFlow, jobRole: string | null) {
  const p = flow.practice;
  return {
    roleHook: roleHookFor(flow, jobRole),
    content: flow.content,
    audio: audioSentences(flow),
    video: flow.video ?? null,
    tutorLines: flow.tutorLines,
    practice: { id: p.id, instruction: p.instruction, parts: p.parts, requiredParts: p.requiredParts, minSends: p.minSends, blockedReason: p.blockedReason, tips: p.tips, success: p.success },
    quiz: flow.quiz.map((q) => ({ question: q.question, options: q.options })),
  };
}

/** The four-step flow for a real lesson, or "none" when it cannot be opened (the lesson page shows the locked notice). */
export async function getLessonFlow(db: PrismaClient, owner: Owner, courseSlug: string, lessonSlug: string, jobRole: string | null): Promise<FlowLookup> {
  const lesson = await db.courseLesson.findUnique({ where: { slug: lessonSlug }, select: lessonSelect });
  const course = lesson?.module.level.course;
  if (!lesson || !course || course.slug !== courseSlug || lesson.status !== READY || lesson.module.status !== READY) return { kind: "none" };
  const flow = flowFromContent(lesson.content, lesson.title, course.toolName);
  if (!flow) return { kind: "none" };

  const siblings = lesson.module.lessons;
  const i = siblings.findIndex((s) => s.slug === lesson.slug);
  const base = `/forloeb/${course.slug}`;
  const open = (k: number) => (k >= 0 && k < siblings.length && siblings[k]!.status === READY ? `${base}/${siblings[k]!.slug}` : null);
  const completed = await db.courseLessonCompletion.findUnique({
    where: { organizationId_userId_lessonId: { organizationId: owner.organizationId, userId: owner.userId, lessonId: lesson.id } },
    select: { id: true },
  });
  const mission = missionOf(lesson.module.mission);
  return {
    kind: "ok",
    view: {
      ref: { kind: "db", slug: lesson.slug },
      course: { slug: course.slug, toolName: course.toolName, href: base },
      module: { id: lesson.module.id, slug: lesson.module.slug, nr: lesson.module.nr, title: lesson.module.title, hasMission: mission !== null, href: `${base}/modul/${lesson.module.slug}` },
      lesson: { slug: lesson.slug, title: lesson.title, minutes: lesson.minutes, completed: Boolean(completed) },
      position: i + 1,
      total: siblings.length,
      prevHref: open(i - 1),
      nextHref: open(i + 1),
      nextTitle: open(i + 1) ? siblings[i + 1]!.title : null,
      missionHref: `${base}/modul/${lesson.module.slug}/mission`,
      missionTitle: mission?.title ?? null,
      ...toView(flow, jobRole),
    },
  };
}

/** The four-step flow for a lesson in one of the example courses on Kurser (LAB_KURSER). */
export function getDemoLessonFlow(spor: string, nr: number, jobRole: string | null): FlowLookup {
  const d = demoFlow(spor, nr);
  if (!d) return { kind: "none" };
  const base = `/forloeb/${spor}`;
  const total = d.demo.lessons.length;
  const next = nr < total ? nr + 1 : null;
  return {
    kind: "ok",
    view: {
      ref: { kind: "demo", spor, nr },
      course: { slug: spor, toolName: d.card.t, href: "/forloeb" },
      module: { id: `demo-${spor}`, slug: "1", nr: 1, title: d.demo.module, hasMission: false, href: `${base}/modul/1` },
      lesson: { slug: `${spor}-${nr}`, title: d.lesson.t, minutes: d.lesson.min, completed: false },
      position: nr,
      total,
      prevHref: nr > 1 ? `${base}/${nr - 1}` : null,
      nextHref: next ? `${base}/${next}` : null,
      nextTitle: next ? d.demo.lessons[next - 1]!.t : null,
      missionHref: `${base}/modul/1`,
      missionTitle: null,
      ...toView(d.flow, jobRole),
    },
  };
}

/** The full flow behind a lesson (server only: right answers, system prompt, fallbacks). */
export async function resolveFlow(db: PrismaClient, ref: LessonRef) {
  if (ref.kind === "demo") {
    const d = demoFlow(ref.spor, ref.nr);
    return d ? { flow: d.flow, title: d.lesson.t, lesson: null } : null;
  }
  const lesson = await db.courseLesson.findUnique({ where: { slug: ref.slug }, select: lessonSelect });
  if (!lesson || lesson.status !== READY || lesson.module.status !== READY) return null;
  const flow = flowFromContent(lesson.content, lesson.title, lesson.module.level.course.toolName);
  return flow ? { flow, title: lesson.title, lesson } : null;
}

/** Old name kept for the review question and tests: the flow of a real lesson by slug. */
export async function getFlowContent(db: PrismaClient, lessonSlug: string) {
  const r = await resolveFlow(db, { kind: "db", slug: lessonSlug });
  return r?.lesson ? { lesson: r.lesson, flow: r.flow } : null;
}

export function missionOf(raw: unknown): (Mission & { reviewQuestionIds: string[] }) | null {
  if (!raw || typeof raw !== "object") return null;
  const { reviewQuestionIds: ids, ...rest } = raw as { reviewQuestionIds?: unknown };
  const m = missionSchema.safeParse(rest);
  if (!m.success) return null;
  return { ...m.data, reviewQuestionIds: Array.isArray(ids) ? ids.filter((x): x is string => typeof x === "string") : [] };
}

export type CheckAnswer = { ok: true; correct: boolean; explanation?: string } | { ok: false; error: "NOT_FOUND" };

/** One quiz answer. A wrong answer returns the explanation; the learner can try again at once (never fails). */
export async function checkFlowAnswer(db: PrismaClient, ref: LessonRef, question: number, chosen: number): Promise<CheckAnswer> {
  const found = await resolveFlow(db, ref);
  const q = found?.flow.quiz[question];
  if (!q) return { ok: false, error: "NOT_FOUND" };
  const correct = q.correctIndex === chosen;
  return correct ? { ok: true, correct } : { ok: true, correct, explanation: q.explanation };
}

export interface CompleteResult {
  ok: true;
  gamification: EngineResult;
  module: { done: number; total: number; completed: boolean };
}

/**
 * The learner finished the quiz. `answers` are the final (right) answers, checked here, so a lesson is only completed
 * with every question right. firstTryAll is reported by the client (it saw the wrong attempts); it only drives the
 * "Ren plade" badge and +5 XP. Example-course lessons give XP and badges too (keyed "demo:<course>:<nr>"); their
 * progress is example data, so no completion row is stored for them.
 */
export async function completeFlowLesson(
  db: PrismaClient,
  actor: Owner,
  ref: LessonRef,
  input: { answers: number[]; firstTryAll: boolean; secondsSpent: number },
): Promise<CompleteResult | { ok: false; error: "NOT_FOUND" | "WRONG" }> {
  const found = await resolveFlow(db, ref);
  if (!found) return { ok: false, error: "NOT_FOUND" };
  const { lesson, flow } = found;
  if (flow.quiz.length !== input.answers.length || flow.quiz.some((q, i) => q.correctIndex !== input.answers[i])) return { ok: false, error: "WRONG" };
  const store = prismaStore(db);
  const a: Actor = { userId: actor.userId, organizationId: actor.organizationId };

  if (!lesson && ref.kind === "demo") {
    const key = `demo:${ref.spor}:${ref.nr}`;
    const results = [
      await recordEvent(store, a, "QUIZ_PASSED", { lessonId: key, firstTryAll: input.firstTryAll, questions: flow.quiz.length }, `quiz:${key}`),
      await recordEvent(store, a, "LESSON_COMPLETED", { lessonId: key, courseSlug: ref.spor }, `lesson:${key}`),
    ];
    const total = demoCourse(ref.spor)?.lessons.length ?? 1;
    const done = await db.activityEvent.count({ where: { userId: actor.userId, type: "LESSON_COMPLETED", dedupeKey: { startsWith: `lesson:demo:${ref.spor}:` } } });
    return { ok: true, gamification: mergeResults(results)!, module: { done, total, completed: done >= total } };
  }
  if (!lesson) return { ok: false, error: "NOT_FOUND" };

  const courseId = lesson.module.level.courseId;
  const seconds = Math.max(0, Math.min(6 * 3600, Math.round(input.secondsSpent)));
  await db.courseLessonCompletion.upsert({
    where: { organizationId_userId_lessonId: { organizationId: actor.organizationId, userId: actor.userId, lessonId: lesson.id } },
    create: { organizationId: actor.organizationId, userId: actor.userId, lessonId: lesson.id, courseId, firstTryAll: input.firstTryAll, secondsSpent: seconds },
    update: {},
  });
  const results = [
    await recordEvent(store, a, "QUIZ_PASSED", { lessonId: lesson.id, lessonSlug: lesson.slug, firstTryAll: input.firstTryAll, questions: flow.quiz.length }, `quiz:${lesson.id}`),
    ...(await afterLessonCompleted(db, a, lesson.id)),
  ];
  const mod = await moduleProgress(db, actor, lesson.module.id);
  return { ok: true, gamification: mergeResults(results)!, module: mod };
}

/** Lessons done in a module; completed when every ready lesson in it is done. */
export async function moduleProgress(db: PrismaClient, owner: Owner, moduleId: string) {
  const lessons = await db.courseLesson.findMany({ where: { moduleId }, select: { id: true, status: true } });
  const done = await db.courseLessonCompletion.count({ where: { userId: owner.userId, organizationId: owner.organizationId, lessonId: { in: lessons.map((l) => l.id) } } });
  const ready = lessons.filter((l) => l.status === READY).length;
  return { done, total: lessons.length, completed: ready > 0 && done >= ready };
}

/**
 * Shared by the v2 flow and the older lesson page: lesson completed → event. A module is completed when every lesson
 * that is ready in it is completed (a module marked ready may still have lessons on the way); its completion schedules
 * the review question three days later. A course is completed only when all of its lessons are ready and completed.
 */
export async function afterLessonCompleted(db: PrismaClient, actor: Actor, lessonId: string): Promise<EngineResult[]> {
  if (!actor.organizationId) return [];
  const lesson = await db.courseLesson.findUnique({
    where: { id: lessonId },
    select: { id: true, slug: true, module: { select: { id: true, slug: true, mission: true, level: { select: { course: { select: { id: true, slug: true } } } } } } },
  });
  if (!lesson) return [];
  const owner = { userId: actor.userId, organizationId: actor.organizationId };
  const store = prismaStore(db);
  const out = [await recordEvent(store, actor, "LESSON_COMPLETED", { lessonId: lesson.id, lessonSlug: lesson.slug, moduleSlug: lesson.module.slug }, `lesson:${lesson.id}`)];

  const mod = await moduleProgress(db, owner, lesson.module.id);
  if (!mod.completed) return out;
  out.push(await recordEvent(store, actor, "MODULE_COMPLETED", { moduleId: lesson.module.id, moduleSlug: lesson.module.slug }, `module:${lesson.module.id}`));
  await scheduleReview(db, owner, lesson.module.id, missionOf(lesson.module.mission)?.reviewQuestionIds ?? []);

  // The course counts only when ALL its lessons exist and are completed (Superbruger: Claude follows the certificate),
  // so a course with content still coming can never be "completed" early.
  const course = lesson.module.level.course;
  const all = await db.courseLesson.findMany({ where: { module: { level: { courseId: course.id } } }, select: { id: true, status: true, module: { select: { status: true } } } });
  const allReady = all.length > 0 && all.every((l) => l.status === READY && l.module.status === READY);
  const doneInCourse = allReady ? await db.courseLessonCompletion.count({ where: { ...owner, lessonId: { in: all.map((l) => l.id) } } }) : 0;
  if (allReady && doneInCourse >= all.length) {
    out.push(await recordEvent(store, actor, "COURSE_COMPLETED", { courseId: course.id, courseSlug: course.slug }, `course:${course.id}`));
  }
  return out;
}

async function scheduleReview(db: PrismaClient, owner: Owner, moduleId: string, questionIds: string[]) {
  const pick = questionIds[Math.floor(Math.random() * questionIds.length)];
  if (!pick) return;
  const dueAt = new Date(Date.now() + REVIEW_AFTER_DAYS * 86_400_000);
  await db.reviewPrompt.upsert({
    where: { userId_organizationId_moduleId: { userId: owner.userId, organizationId: owner.organizationId, moduleId } },
    create: { ...owner, moduleId, questionKey: pick, dueAt },
    update: {},
  });
}

/** Once per request (React cache): several parts of a page ask for the same thing (Marco 2026-12-09, speed). */
export const getPreferences = cache(getPreferencesUncached);

/** Once per request (React cache): several parts of a page ask for the same thing (Marco 2026-12-09, speed). */
export const getHud = cache(getHudUncached);
