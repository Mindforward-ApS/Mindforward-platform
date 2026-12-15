"use server";

import { z } from "zod";
import { examPassed, scoreAnswers, EXAM_QUESTIONS } from "@/lib/kurser-eksamen";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { bedoemEksamen, drawnQuestions, examAccess, newDraw } from "@/server/kurser/eksamen";
import { learnerRetning, mayOpenKursus } from "@/server/kurser/retning";
import { claimDraw, releaseDraw, saveFremdrift } from "@/server/kurser/fremdrift";
import { getLocale } from "@/server/i18n/locale";

// Niveau-eksamen (Marco 2026-12-14): start an attempt (a new random draw) and hand it in. The answers are scored here;
// the browser never sees the right answers before it has answered. A passed exam is saved as "eksamen:<slug>-<level>".

const target = z.object({ slug: z.enum(["chatgpt", "claude", "copilot"]), level: z.number().int().min(1).max(5) });

type Fail = { ok: false; error: "INVALID" | "UNAUTHORIZED" | "NOT_OPEN" | "EXPIRED" | "USED" | "PII" | "AI_UNAVAILABLE" };

async function member() {
  try {
    const ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
    return { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  } catch (err) {
    if (err instanceof AuthzError) return null;
    throw err;
  }
}

export async function startEksamen(raw: unknown): Promise<{ ok: true; token: string; questions: { question: string; options: string[] }[] } | Fail> {
  const owner = await member();
  if (!owner) return { ok: false, error: "UNAUTHORIZED" };
  const parsed = target.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  const { slug, level } = parsed.data;
  // Only the exams of the learner's own tool (Marco 2026-12-15).
  if (!(await mayOpenKursus(db(), owner, slug))) return { ok: false, error: "NOT_OPEN" };
  const access = await examAccess(db(), owner, slug, level, (await getLocale()));
  // A passed exam can be taken again for practice; it is never taken away.
  if (!access || !(access.status === "ready" || access.status === "passed")) return { ok: false, error: "NOT_OPEN" };
  return { ok: true, ...newDraw(owner, slug, level, Date.now(), (await getLocale())) };
}

const handIn = target.extend({
  token: z.string().min(10).max(2000),
  answers: z.array(z.number().int().min(0).max(3).nullable()).length(EXAM_QUESTIONS),
  variant: z.enum(["own", "example"]),
  answer: z.string().trim().min(3).max(4000),
});

export type EksamenResultat = {
  ok: true;
  passed: boolean;
  correct: number;
  total: number;
  /** The questions answered wrong, with the lesson to take again. No right answers are revealed. */
  wrong: { question: string; explanation: string; lesson: { nr: string; title: string; course: string; href: string } | null }[];
  task: { passed: boolean; feedback: string; criteria: { id: string; text: string; met: boolean; note: string }[] };
};

export async function afleverEksamen(raw: unknown): Promise<EksamenResultat | Fail> {
  const owner = await member();
  if (!owner) return { ok: false, error: "UNAUTHORIZED" };
  const parsed = handIn.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  const { slug, level, token, answers, variant, answer } = parsed.data;
  if (!(await mayOpenKursus(db(), owner, slug))) return { ok: false, error: "NOT_OPEN" };
  const access = await examAccess(db(), owner, slug, level, (await getLocale()));
  if (!access || !(access.status === "ready" || access.status === "passed")) return { ok: false, error: "NOT_OPEN" };
  const draw = drawnQuestions(token, owner, slug, level, Date.now(), (await getLocale()));
  if (!draw || draw.questions.length !== answers.length) return { ok: false, error: "EXPIRED" };
  const drawn = draw.questions;
  // A draw can be handed in once. If Sofia cannot grade it, the draw is given back so the learner can try again.
  if (!(await claimDraw(db(), owner, draw.nonce))) return { ok: false, error: "USED" };

  const task = await bedoemEksamen(owner, { tool: slug, level, variant, answer }, (await getLocale()), (await learnerRetning(db(), owner)).variant);
  if (!task.ok) {
    await releaseDraw(db(), owner, draw.nonce);
    return { ok: false, error: task.error === "PII" ? "PII" : "AI_UNAVAILABLE" };
  }

  const { correct, results } = scoreAnswers(drawn.map((q) => q.correctIndex), answers);
  const passed = examPassed(correct, task.passed);
  if (passed) await saveFremdrift(db(), owner, [access.meta.item], { allowExam: true });
  return {
    ok: true,
    passed,
    correct,
    total: drawn.length,
    wrong: drawn.flatMap((q, i) => (results[i] ? [] : [{ question: q.question, explanation: q.explanation, lesson: q.lessonInfo }])),
    task: { passed: task.passed, feedback: task.feedback, criteria: task.criteria },
  };
}
