import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import type { Locale } from "@/lib/i18n";
import { examMaxOpen, examStatus, moduleGate } from "@/lib/kurser-eksamen";
import { localDay, minutesByDay, weekMinutes } from "@/lib/laeringstid";
import { modulerIRaekkefoelge } from "@/lib/kurser-raekkefoelge";
import { kurserFor, lessonKey, lessonReady, visibleKurser, type Tool } from "./catalog";
import { examMetas, introOnly, openLevels } from "./eksamen";
import { USED_DRAW_PREFIX } from "./fremdrift";

// The learner's real dashboard data from the new courses (Marco 2026-12-15: no example data for test users):
// learning time per day, the next lesson, an exam that is ready, and how far they are in their courses.

type Owner = { userId: string; organizationId: string };

/** Expected minutes per lesson id, across every course (ids are the same in both languages). */
function lessonMinutes(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const k of kurserFor("da")) for (const m of k.modules) for (const l of m.lessons) out[l.id] = l.minutes;
  return out;
}

export interface DashboardKurser {
  /** Minutes per day ("2026-12-15" → 17), Danish time. */
  days: Record<string, number>;
  /** Today in Danish time ("2026-12-15"). */
  today: string;
  weekMinutes: number;
  /** Ready lessons finished in the visible courses, and how many there are. */
  done: number;
  total: number;
  next: { title: string; course: string; minutes: number; href: string } | null;
  exam: { cert: string; href: string } | null;
}

/** Learning time per day and today (Danish time), for the Læringstid card on the dashboard and on Kurser. */
export async function learningTime(db: PrismaClient, owner: Owner, now = new Date()): Promise<{ days: Record<string, number>; today: string }> {
  const rows = await db.kursusFremdrift.findMany({ where: owner, select: { itemId: true, completedAt: true } });
  return { days: minutesByDay(rows, lessonMinutes()), today: localDay(now) };
}

export async function dashboardKurser(db: PrismaClient, owner: Owner, tool: Tool | null, locale: Locale = "da", now = new Date()): Promise<DashboardKurser> {
  const rows = await db.kursusFremdrift.findMany({ where: { ...owner, NOT: { itemId: { startsWith: USED_DRAW_PREFIX } } }, select: { itemId: true, completedAt: true } });
  const doneIds = rows.map((r) => r.itemId);
  const today = localDay(now);
  const days = minutesByDay(rows, lessonMinutes());

  const kurser = visibleKurser(tool, locale);
  const metas = tool ? examMetas(tool, locale) : [];
  const maxOpen = openLevels();
  const intro = introOnly();
  let done = 0, total = 0;
  let next: DashboardKurser["next"] = null;
  for (const { kursus: k, m } of modulerIRaekkefoelge(kurser)) {
    const ready = m.lessons.filter((l) => lessonReady(k.slug, l));
    const skipped = doneIds.includes(`skip:${k.slug}-${m.nr}`);
    total += ready.length;
    done += skipped ? ready.length : ready.filter((l) => doneIds.includes(l.id)).length;
    if (next || skipped || moduleGate(m.nr, m.level, metas, doneIds, maxOpen, intro)) continue;
    const l = ready.find((x) => !x.optional && !doneIds.includes(x.id));
    if (l) next = { title: l.title, course: k.title, minutes: l.minutes, href: `/forloeb/${k.slug}/${lessonKey(l)}` };
  }
  const ready = metas.find((e) => examStatus(e, metas, doneIds, examMaxOpen(maxOpen, intro)) === "ready");
  return { days, today, weekMinutes: weekMinutes(days, today), done, total, next, exam: ready ? { cert: ready.cert, href: ready.href } : null };
}

export interface PraestationerKurser {
  courses: { started: number; of: number };
  modules: { done: number; of: number };
  lessons: { done: number; of: number };
  /** Newest first: finished lessons and passed exams, with when (ISO). */
  recent: { kind: "lesson" | "exam"; title: string; sub: string; at: string }[];
}

/** Real progress in the visible courses for Præstationer, and the latest finished lessons and passed exams. */
export async function praestationerKurser(db: PrismaClient, owner: Owner, tool: Tool | null, locale: Locale = "da", recentMax = 6): Promise<PraestationerKurser> {
  const rows = await db.kursusFremdrift.findMany({ where: { ...owner, NOT: { itemId: { startsWith: USED_DRAW_PREFIX } } }, select: { itemId: true, completedAt: true }, orderBy: { completedAt: "desc" } });
  const ids = rows.map((r) => r.itemId);
  const kurser = visibleKurser(tool, locale);
  const res: PraestationerKurser = { courses: { started: 0, of: 0 }, modules: { done: 0, of: 0 }, lessons: { done: 0, of: 0 }, recent: [] };
  const lessonById = new Map<string, { title: string; course: string }>();
  for (const k of kurser) {
    let any = false;
    for (const m of k.modules) {
      for (const l of m.lessons) lessonById.set(l.id, { title: l.title, course: k.title });
      const ready = m.lessons.filter((l) => lessonReady(k.slug, l));
      if (!ready.length) continue;
      const skipped = ids.includes(`skip:${k.slug}-${m.nr}`);
      const n = skipped ? ready.length : ready.filter((l) => ids.includes(l.id)).length;
      res.lessons.done += n;
      res.lessons.of += ready.length;
      res.modules.of += 1;
      if (n === ready.length) res.modules.done += 1;
      if (ready.some((l) => ids.includes(l.id))) any = true;
    }
    res.courses.of += 1;
    if (any) res.courses.started += 1;
  }
  const exams = tool ? examMetas(tool, locale) : [];
  for (const r of rows) {
    if (res.recent.length >= recentMax) break;
    const lesson = lessonById.get(r.itemId);
    const exam = exams.find((e) => e.item === r.itemId);
    if (lesson) res.recent.push({ kind: "lesson", title: lesson.title, sub: lesson.course, at: r.completedAt.toISOString() });
    else if (exam) res.recent.push({ kind: "exam", title: exam.cert, sub: exam.name, at: r.completedAt.toISOString() });
  }
  return res;
}

export interface MemberCourseProgress {
  courseSlug: string;
  toolName: string;
  modules: { nr: number; title: string; completed: number; total: number }[];
}

/** One member's progress in their visible courses (Forstå AI + their tool), per module: counts only, never answers.
 *  Org-scoped by the caller's `owner` (the admin's organization). Replaces the old Greb-course progress (2026-12-16). */
export async function memberKursusProgress(db: PrismaClient, owner: Owner, tool: Tool | null, locale: Locale = "da"): Promise<MemberCourseProgress[]> {
  const rows = await db.kursusFremdrift.findMany({ where: owner, select: { itemId: true } });
  const ids = new Set(rows.map((r) => r.itemId));
  return visibleKurser(tool, locale).map((k) => ({
    courseSlug: k.slug,
    toolName: k.title,
    modules: k.modules.flatMap((m) => {
      const ready = m.lessons.filter((l) => lessonReady(k.slug, l));
      if (!ready.length) return [];
      const skipped = ids.has(`skip:${k.slug}-${m.nr}`);
      return [{ nr: m.nr, title: m.title, completed: skipped ? ready.length : ready.filter((l) => ids.has(l.id)).length, total: ready.length }];
    }),
  }));
}
