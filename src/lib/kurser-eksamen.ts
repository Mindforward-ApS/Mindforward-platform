// Niveau-eksamen (Marco 2026-12-14): pure rules shared by the server and the course page. No server imports here.
// - One exam per tool course and level, the last step of the level. Forstå AI modules of the same level count toward it.
// - The exam opens when every ready, non-optional lesson it covers is finished (a module skipped by the placement test
//   counts as finished) and the exams of the earlier levels are passed. It can never be skipped.
// - Pass: at least 8 of 10 questions right and the written task passed.
// - The next level opens only when the exam is passed (hard lock with a note and a link, never a dead end).

export const EXAM_QUESTIONS = 10;
export const EXAM_PASS_MIN = 8;
export const EXAM_MINUTES = 15;

export const LEVEL_NAMES: Record<number, string> = { 1: "Kom i gang", 2: "Hverdag", 3: "Arbejdsgange", 4: "Agenter" };
/** English level names (Marco 2026-12-15: the platform can be switched to English). */
const LEVEL_NAMES_EN: Record<number, string> = { 1: "Getting started", 2: "Everyday work", 3: "Workflows", 4: "Agents" };
export const levelName = (level: number, locale: "da" | "en" = "da") =>
  locale === "en" ? (LEVEL_NAMES_EN[level] ?? `Level ${level}`) : (LEVEL_NAMES[level] ?? `Niveau ${level}`);
/** The level certificate, e.g. "Hverdag med ChatGPT" / "Everyday work with ChatGPT". */
export const certName = (level: number, toolName: string, locale: "da" | "en" = "da") =>
  locale === "en" ? `${levelName(level, "en")} with ${toolName}` : `${levelName(level)} med ${toolName}`;

export const examItem = (slug: string, level: number) => `eksamen:${slug}-${level}`;
export const examHref = (slug: string, level: number) => `/forloeb/${slug}/eksamen/${level}`;
export const isExamItem = (s: string) => s.startsWith("eksamen:");

/** "chatgpt-2-3" → { slug: "chatgpt", module: 2, lesson: 3 }. */
export function LESSON_REF_PARTS(ref: string): { slug: string; module: number; lesson: number } | null {
  const m = /^(forstaa-ai|chatgpt|claude|copilot)-(\d+)-(\d+)$/.exec(ref);
  return m ? { slug: m[1]!, module: Number(m[2]), lesson: Number(m[3]) } : null;
}

export interface ExamLesson {
  /** Progress id of the lesson ("chatgpt-1-2", "forstaa-1-1"). */
  id: string;
  /** Progress id of a skipped module ("skip:chatgpt-1"): counts the lesson as finished. */
  skip: string;
  nr: string;
  title: string;
  course: string;
  href: string;
}

export interface ExamMeta {
  slug: string;
  level: number;
  name: string;
  cert: string;
  href: string;
  item: string;
  /** False while the level's lessons are not written yet (or there is no question bank): the card says it opens later. */
  available: boolean;
  /** Module nr of the tool course's last module on this level (where the exam card sits), or null. */
  lastModule: number | null;
  lessons: ExamLesson[];
}

/** soon: lessons or bank not ready · closed: above the open levels (KURSER_AABNE_NIVEAUER) · blocked: an earlier exam
 *  is not passed · locked: lessons missing · ready · passed. */
export type ExamStatus = "soon" | "closed" | "blocked" | "locked" | "ready" | "passed";

export const lessonDone = (l: ExamLesson, done: readonly string[]) => done.includes(l.id) || done.includes(l.skip);
export const missingLessons = (m: ExamMeta, done: readonly string[]) => m.lessons.filter((l) => !lessonDone(l, done));

/** The first exam on a lower level that is open for business but not passed: it locks `level`. */
export function lockedBy(level: number, metas: readonly ExamMeta[], done: readonly string[]): ExamMeta | null {
  return [...metas].sort((a, b) => a.level - b.level).find((m) => m.level < level && m.available && !done.includes(m.item)) ?? null;
}

export function examStatus(m: ExamMeta, metas: readonly ExamMeta[], done: readonly string[], maxOpen = 4): ExamStatus {
  if (done.includes(m.item)) return "passed";
  if (m.level > maxOpen) return "closed";
  if (!m.available) return "soon";
  if (lockedBy(m.level, metas, done)) return "blocked";
  return missingLessons(m, done).length ? "locked" : "ready";
}

/** Which answers are right. A missing or out-of-range answer counts as wrong. */
export function scoreAnswers(keys: readonly number[], answers: readonly (number | null)[]) {
  const results = keys.map((k, i) => answers[i] === k);
  return { correct: results.filter(Boolean).length, results };
}

/** Why lessons on `level` cannot be opened yet: above the open levels, or an earlier exam to pass first. Null = open. */
export function levelGate(level: number, metas: readonly ExamMeta[], done: readonly string[], maxOpen: number): { kind: "closed" } | { kind: "exam"; exam: ExamMeta } | null {
  if (level > maxOpen) return { kind: "closed" };
  const exam = lockedBy(level, metas, done);
  return exam ? { kind: "exam", exam } : null;
}

/** KURSER_KUN_INTRO (Marco 2026-12-16): only module 1 of each course is open; every other module is closed, also on
 *  level 1. Without it only KURSER_AABNE_NIVEAUER can close a level; passing an exam is not needed (2026-12-21). */
export function moduleGate(nr: number, level: number, metas: readonly ExamMeta[], done: readonly string[], maxOpen: number, introOnly = false): { kind: "closed" } | { kind: "exam"; exam: ExamMeta } | null {
  if (introOnly && nr !== 1) return { kind: "closed" };
  // Marco 2026-12-21: no module is locked behind an exam any more; only the open-levels setting can close a level.
  return level > maxOpen ? { kind: "closed" } : null;
}

/** The open levels as exams see them: with KURSER_KUN_INTRO every exam not passed yet is closed. */
export const examMaxOpen = (maxOpen: number, introOnly = false) => (introOnly ? 0 : maxOpen);

export const examPassed = (correct: number, taskPassed: boolean) => correct >= EXAM_PASS_MIN && taskPassed;

/** Draws `n` question indices with a good mix (Marco 2026-12-14): the courses take turns (Forstå AI and the tool
 *  course), inside a course the modules take turns, and each turn takes a lesson not used yet. So one attempt never asks
 *  twice about the same lesson while there are lessons enough. Small levels get a second question from a lesson only
 *  when every lesson has had one. `random` returns a number in [0, 1). */
export function drawStratified(bank: readonly { lesson: string }[], n: number, random: () => number = Math.random): number[] {
  const pick = <T,>(xs: T[]): T => xs.splice(Math.floor(random() * xs.length), 1)[0]!;
  const shuffled = <T,>(xs: T[]): T[] => {
    const rest = [...xs];
    const out: T[] = [];
    while (rest.length) out.push(pick(rest));
    return out;
  };
  const moduleOf = (ref: string) => ref.replace(/-\d+$/, "");
  const courseOf = (ref: string) => ref.replace(/-\d+-\d+$/, "");
  const byLesson = new Map<string, number[]>();
  bank.forEach((q, i) => byLesson.set(q.lesson, [...(byLesson.get(q.lesson) ?? []), i]));
  const want = Math.min(n, bank.length);
  const out: number[] = [];
  while (out.length < want) {
    // One round: every lesson that still has questions may be used once.
    const courses = new Map<string, Map<string, string[]>>();
    for (const [lesson, qs] of byLesson) {
      if (!qs.length) continue;
      const mods = courses.get(courseOf(lesson)) ?? new Map<string, string[]>();
      mods.set(moduleOf(lesson), [...(mods.get(moduleOf(lesson)) ?? []), lesson]);
      courses.set(courseOf(lesson), mods);
    }
    if (!courses.size) break;
    const turns = shuffled([...courses.keys()]).map((c) => ({ mods: courses.get(c)!, order: shuffled([...courses.get(c)!.keys()]), at: 0 }));
    let took = true;
    while (took && out.length < want) {
      took = false;
      for (const t of turns) {
        if (out.length >= want) break;
        // The next module of this course that still has an unused lesson in this round.
        for (let k = 0; k < t.order.length; k++) {
          const mod = t.order[(t.at + k) % t.order.length]!;
          const lessons = t.mods.get(mod)!;
          if (!lessons.length) continue;
          t.at = (t.at + k + 1) % t.order.length;
          out.push(pick(byLesson.get(pick(lessons))!));
          took = true;
          break;
        }
      }
    }
  }
  return shuffled(out);
}
