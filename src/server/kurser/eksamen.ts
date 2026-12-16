import "server-only";
import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import chatgptRaw from "../../../content/kurser/kilde/eksamen/chatgpt.json";
import claudeRaw from "../../../content/kurser/kilde/eksamen/claude.json";
import copilotRaw from "../../../content/kurser/kilde/eksamen/copilot.json";
import chatgptEnRaw from "../../../content/kurser/kilde/eksamen-en/chatgpt.json";
import claudeEnRaw from "../../../content/kurser/kilde/eksamen-en/claude.json";
import copilotEnRaw from "../../../content/kurser/kilde/eksamen-en/copilot.json";
import type { Locale } from "@/lib/i18n";
import { serverEnv } from "@/lib/env";
import { klaret, medBevis, omFravaer } from "@/lib/kurser-bedoemmelse";
import { certName, drawStratified, EXAM_QUESTIONS, examHref, examMaxOpen, examItem, examStatus, levelName, LESSON_REF_PARTS, lockedBy, missingLessons, type ExamLesson, type ExamMeta } from "@/lib/kurser-eksamen";
import { examFileSchema, type ExamFile, type ExamQuestion, type ExamTask } from "@/lib/schemas/eksamen";
import type { PrismaClient } from "@/generated/prisma/client";
import { isRealVariant, type RoleVariant } from "@/lib/kurser-retning";
import { gateway, GatewayError } from "@/server/ai/gateway";
import { listFremdrift } from "./fremdrift";
import { kursus, lessonKey, lessonReady, TOOL_NAME, type Tool } from "./catalog";

// Niveau-eksamen (Marco 2026-12-14). The banks are loaded and checked here (own loader, not kurser:import). The client
// never gets the right answers before it has answered: the draw is a signed token (which questions, for whom, until
// when), and the answers are scored here when the learner hands in.

// ── Banks ──────────────────────────────────────────────────────────────────────────────────────────────────────
type Bank = { questions: ExamQuestion[]; task: ExamTask };

/** Parses a bank file. A broken file disables that course's exams (logged) instead of breaking the course pages. */
function load(raw: unknown, slug: Tool): Map<number, Bank> {
  const parsed = examFileSchema.safeParse(raw);
  if (!parsed.success || parsed.data.slug !== slug) {
    console.error("exam bank invalid", slug, parsed.success ? "slug mismatch" : parsed.error.issues.slice(0, 3));
    return new Map();
  }
  return new Map((parsed.data as ExamFile).levels.map((l) => [l.level, { questions: l.questions, task: l.task }]));
}
const BANKS: Record<Tool, Map<number, Bank>> = { chatgpt: load(chatgptRaw, "chatgpt"), claude: load(claudeRaw, "claude"), copilot: load(copilotRaw, "copilot") };

/** English banks (content/kurser/kilde/eksamen-en, Marco 2026-12-15). A drawn token holds indices into the bank and the
 *  answers are scored by index, so an English level is used only when it is the Danish level translated one to one
 *  (same questions in the same order, same lessons, same right answers, same criteria). Otherwise Danish is shown. */
const BANKS_EN: Record<Tool, Map<number, Bank>> = (() => {
  const en = { chatgpt: load(chatgptEnRaw, "chatgpt"), claude: load(claudeEnRaw, "claude"), copilot: load(copilotEnRaw, "copilot") };
  for (const tool of Object.keys(en) as Tool[]) {
    for (const [level, bank] of en[tool]) {
      const da = BANKS[tool].get(level);
      const same =
        da &&
        da.questions.length === bank.questions.length &&
        da.questions.every((q, i) => q.lesson === bank.questions[i]!.lesson && q.correctIndex === bank.questions[i]!.correctIndex && q.options.length === bank.questions[i]!.options.length) &&
        da.task.criteria.map((c) => `${c.id}:${c.must}`).join() === bank.task.criteria.map((c) => `${c.id}:${c.must}`).join();
      if (!same) {
        console.error("exam bank en does not match da, Danish is used", tool, level);
        en[tool].delete(level);
      }
    }
  }
  return en;
})();
const bank = (tool: Tool, level: number, locale: Locale = "da") => (locale === "en" ? BANKS_EN[tool].get(level) : undefined) ?? BANKS[tool].get(level);

/** The lesson a question points to, when it exists and can be opened. */
function lessonOf(ref: string, locale: Locale = "da") {
  const m = LESSON_REF_PARTS(ref);
  if (!m) return null;
  const k = kursus(m.slug, locale);
  const mod = k?.modules.find((x) => x.nr === m.module);
  const l = mod?.lessons.find((x) => x.nr === `${m.module}.${m.lesson}`);
  if (!k || !mod || !l || !lessonReady(k.slug, l)) return null;
  return { kursus: k, module: mod, lesson: l, href: `/forloeb/${k.slug}/${lessonKey(l)}` };
}

/** The questions of a level that point to an open lesson of that level (so every link in the result works). */
function questionsFor(tool: Tool, level: number): ExamQuestion[] {
  return (BANKS[tool].get(level)?.questions ?? []).filter((q) => {
    const l = lessonOf(q.lesson);
    return l && l.module.level === level && (l.kursus.slug === tool || l.kursus.slug === "forstaa-ai");
  });
}

export const isTool = (s: string): s is Tool => s === "chatgpt" || s === "claude" || s === "copilot";

/** The four level exams of a tool course, with the lessons each one covers. */
export function examMetas(tool: Tool, locale: Locale = "da"): ExamMeta[] {
  const course = kursus(tool, locale);
  const forstaa = kursus("forstaa-ai", locale);
  if (!course) return [];
  const levels = [...new Set(course.modules.map((m) => m.level))].sort((a, b) => a - b);
  return levels.map((level) => {
    const own = course.modules.filter((m) => m.level === level);
    const shared = forstaa?.modules.filter((m) => m.level === level) ?? [];
    const lessons: ExamLesson[] = [...shared.map((m) => ({ k: forstaa!, m })), ...own.map((m) => ({ k: course, m }))].flatMap(({ k, m }) =>
      m.lessons
        .filter((l) => lessonReady(k.slug, l) && !l.optional)
        .map((l) => ({ id: l.id, skip: `skip:${k.slug}-${m.nr}`, nr: l.nr, title: l.title, course: k.tool ? TOOL_NAME[k.tool] : k.title, href: `/forloeb/${k.slug}/${lessonKey(l)}` })),
    );
    const ownReady = own.some((m) => m.lessons.some((l) => lessonReady(course.slug, l)));
    const bank = BANKS[tool].get(level);
    return {
      slug: tool,
      level,
      name: levelName(level, locale),
      cert: certName(level, TOOL_NAME[tool], locale),
      href: examHref(tool, level),
      item: examItem(tool, level),
      available: Boolean(bank) && ownReady && questionsFor(tool, level).length >= EXAM_QUESTIONS,
      lastModule: own.at(-1)?.nr ?? null,
      lessons,
    };
  });
}

/** The example the learner gets: the role variant for their stilling when the bank has one, else the general one. */
const exampleFor = (t: ExamTask, variant: RoleVariant | null) => {
  const role = variant ? t.roles?.[variant] : null;
  return isRealVariant(role) ? role : t.example;
};

/** The task as the learner sees it (no criteria: the exam has no hints). */
export function examTask(tool: Tool, level: number, locale: Locale = "da", variant: RoleVariant | null = null) {
  const t = bank(tool, level, locale)?.task;
  return t ? { title: t.title, own: t.own, example: exampleFor(t, variant) } : null;
}

// ── Draw token ─────────────────────────────────────────────────────────────────────────────────────────────────
const TOKEN_TTL_MS = 3 * 60 * 60 * 1000;
const tokenSchema = z.object({ u: z.string(), o: z.string(), s: z.string(), l: z.number().int(), q: z.array(z.number().int().min(0)).min(1).max(20), e: z.number().int(), n: z.string().regex(/^[a-f0-9]{24}$/) }).strict();
type Owner = { userId: string; organizationId: string };

const sign = (body: string, secret: string) => createHmac("sha256", createHmac("sha256", secret).update("exam-draw:v1").digest()).update(body).digest("base64url");

export function signDraw(owner: Owner, tool: Tool, level: number, q: number[], nowMs: number, secret: string, nonce = randomBytes(12).toString("hex")): string {
  const body = Buffer.from(JSON.stringify({ u: owner.userId, o: owner.organizationId, s: tool, l: level, q, e: nowMs + TOKEN_TTL_MS, n: nonce })).toString("base64url");
  return `${body}.${sign(body, secret)}`;
}

/** The drawn question indices and the draw's id, when the token is genuine, unexpired and made for this person, course and level. */
export function readDraw(token: string, owner: Owner, tool: Tool, level: number, nowMs: number, secret: string): { q: number[]; nonce: string } | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = Buffer.from(sign(body, secret));
  const given = Buffer.from(sig);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  let data: unknown;
  try {
    data = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  const t = tokenSchema.safeParse(data);
  if (!t.success) return null;
  const d = t.data;
  if (d.u !== owner.userId || d.o !== owner.organizationId || d.s !== tool || d.l !== level || d.e < nowMs) return null;
  return { q: d.q, nonce: d.n };
}

/** A new attempt: 10 questions spread over the level's modules and lessons, without the answers. */
export function newDraw(owner: Owner, tool: Tool, level: number, nowMs = Date.now(), locale: Locale = "da") {
  const pool = questionsFor(tool, level);
  const picked = drawStratified(pool, EXAM_QUESTIONS, () => randomInt(0, 1_000_000) / 1_000_000);
  // Indices into the full bank, so the token stays valid while the filter above does not change.
  const all = BANKS[tool].get(level)?.questions ?? [];
  const q = picked.map((i) => all.indexOf(pool[i]!));
  // The shown text in the learner's language: the English bank has the same questions at the same indices.
  const shown = bank(tool, level, locale)?.questions ?? all;
  return {
    token: signDraw(owner, tool, level, q, nowMs, serverEnv().BETTER_AUTH_SECRET),
    questions: q.map((i) => ({ question: shown[i]!.question, options: shown[i]!.options })),
  };
}

/** The drawn questions with their answers, for scoring. Null when the token is not good. */
export function drawnQuestions(token: string, owner: Owner, tool: Tool, level: number, nowMs = Date.now(), locale: Locale = "da") {
  const draw = readDraw(token, owner, tool, level, nowMs, serverEnv().BETTER_AUTH_SECRET);
  const all = bank(tool, level, locale)?.questions ?? [];
  if (!draw || draw.q.some((i) => !all[i])) return null;
  const questions = draw.q.map((i) => {
    const x = all[i]!;
    const l = lessonOf(x.lesson, locale);
    return { ...x, lessonInfo: l ? { nr: l.lesson.nr, title: l.lesson.title, course: l.kursus.tool ? TOOL_NAME[l.kursus.tool] : l.kursus.title, href: l.href } : null };
  });
  return { nonce: draw.nonce, questions };
}

// ── Sofia grades the written task ──────────────────────────────────────────────────────────────────────────────
const output = z.object({
  criteria: z.array(z.object({ id: z.string(), met: z.boolean(), quote: z.string().nullable(), note: z.string().max(300) })),
  feedback: z.string().max(500),
});

export type EksamenOpgave =
  | { ok: true; passed: boolean; feedback: string; criteria: { id: string; text: string; met: boolean; note: string }[] }
  | { ok: false; error: "NOT_FOUND" | "PII" | "AI_UNAVAILABLE" };

/** Like bedoemSvar, with the task text and criteria from the exam bank on the server (never from the client). */
export async function bedoemEksamen(who: Owner, input: { tool: Tool; level: number; variant: "own" | "example"; answer: string }, locale: Locale = "da", roleVariant: RoleVariant | null = null): Promise<EksamenOpgave> {
  const task = bank(input.tool, input.level, locale)?.task;
  if (!task) return { ok: false, error: "NOT_FOUND" };
  const context = [
    `Niveau-eksamen: ${TOOL_NAME[input.tool]}, niveau ${input.level} (${levelName(input.level)})`,
    "Øvelsestype: skriveopgave uden hints",
    `Svarsprog: ${locale === "en" ? "engelsk" : "dansk"}`,
    `Opgaven: ${input.variant === "own" ? task.own : exampleFor(task, roleVariant)}`,
    `Kriterier (id: beskrivelse):\n${task.criteria.map((c) => `- ${c.id}: ${c.text}`).join("\n")}`,
  ].join("\n");
  try {
    const g = await gateway();
    const { data } = await g.callStructured({
      feature: "GRADE_PROMPT_TASK",
      promptKey: "grade-lesson-task",
      ...who,
      userText: input.answer,
      dynamicContext: context,
      dynamicContextLabel: "OPGAVE",
      messages: [{ role: "user", content: `Elevens svar:\n"""\n${input.answer}\n"""` }],
      schema: output,
      toolName: "bedoemmelse",
    });
    const by = new Map(data.criteria.map((c) => [c.id, c]));
    const result = task.criteria.map((c) => {
      const v = by.get(c.id);
      const met = v ? medBevis({ id: c.id, met: v.met, quote: v.quote }, input.answer, omFravaer(c.text)) : false;
      return { id: c.id, text: c.text, met, note: v?.note ?? "" };
    });
    const passed = klaret(task.criteria, (id) => result.find((r) => r.id === id)?.met ?? false);
    return { ok: true, passed, feedback: data.feedback, criteria: result };
  } catch (err) {
    if (err instanceof GatewayError && (err.code === "PII_BLOCKED" || err.code === "PII_WARNING")) return { ok: false, error: "PII" };
    if (!(err instanceof GatewayError)) console.error("grade exam task failed", err instanceof Error ? err.name : "unknown");
    return { ok: false, error: "AI_UNAVAILABLE" };
  }
}

// ── Open levels ────────────────────────────────────────────────────────────────────────────────────────────────
/** The highest level learners can open (KURSER_AABNE_NIVEAUER, default 1). The only place that reads the setting. */
export const openLevels = (): number => serverEnv().KURSER_AABNE_NIVEAUER;
/** Locked modules/levels are blurred with a lock on top (KURSER_LAAST_SLOER, default on). The only place that reads it. */
export const lockedVeil = (): boolean => serverEnv().KURSER_LAAST_SLOER;
/** Only module 1 of each course is open (KURSER_KUN_INTRO, default on). The only place that reads it. */
export const introOnly = (): boolean => serverEnv().KURSER_KUN_INTRO;

/** Where the learner stands with one exam, from the database (the truth; the browser copy is only for speed). */
export async function examAccess(db: PrismaClient, owner: Owner, tool: Tool, level: number, locale: Locale = "da") {
  const metas = examMetas(tool, locale);
  const meta = metas.find((m) => m.level === level) ?? null;
  const done = await listFremdrift(db, owner);
  const maxOpen = examMaxOpen(openLevels(), introOnly());
  if (!meta) return null;
  return {
    meta,
    metas,
    done,
    maxOpen,
    status: examStatus(meta, metas, done, maxOpen),
    missing: missingLessons(meta, done),
    blockedBy: lockedBy(level, metas, done),
  };
}
