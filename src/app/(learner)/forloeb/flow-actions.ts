"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { assemblePrompt, evaluatePractice } from "@/lib/lesson-flow";
import { gateway, GatewayError } from "@/server/ai/gateway";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { recordEvent, mergeResults, type EngineResult } from "@/server/gamification/engine";
import { prismaStore } from "@/server/gamification/store";
import { checkFlowAnswer, completeFlowLesson, resolveFlow } from "@/server/lessonflow/service";

// Lesson flow v2 actions (Marco 2026-12-06). Each authenticates first; progress is for this user in the active org.

// A real lesson (slug) or a lesson in one of the example courses on Kurser.
const ref = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("db"), slug: z.string().regex(/^[a-z]+-l\d{2}-\d{2}$/) }).strict(),
  z.object({ kind: z.literal("demo"), spor: z.string().regex(/^[a-z-]{2,40}$/), nr: z.number().int().min(1).max(50) }).strict(),
]);
type Fail = { ok: false; error: "UNAUTHORIZED" | "INVALID" | "NOT_FOUND" | "WRONG" };

async function actor() {
  const ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  return { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
}

function authFail(err: unknown): Fail {
  if (err instanceof AuthzError) return { ok: false, error: "UNAUTHORIZED" };
  throw err;
}

export async function checkQuizAnswer(lesson: unknown, question: number, chosen: number) {
  const p = z.object({ lesson: ref, question: z.number().int().min(0).max(2), chosen: z.number().int().min(0).max(3) }).safeParse({ lesson, question, chosen });
  if (!p.success) return { ok: false, error: "INVALID" } as const;
  try {
    await actor();
  } catch (err) {
    return authFail(err);
  }
  return checkFlowAnswer(db(), p.data.lesson, p.data.question, p.data.chosen);
}

export async function completeLesson(lesson: unknown, raw: unknown) {
  const p = z
    .object({ answers: z.array(z.number().int().min(0).max(3)).min(1).max(3), firstTryAll: z.boolean(), secondsSpent: z.number().min(0).max(86_400) })
    .safeParse(raw);
  const l = ref.safeParse(lesson);
  if (!l.success || !p.success) return { ok: false, error: "INVALID" } as const;
  let who;
  try {
    who = await actor();
  } catch (err) {
    return authFail(err);
  }
  const r = await completeFlowLesson(db(), who, l.data, p.data);
  if (r.ok) revalidatePath("/forloeb", "layout");
  return r;
}

export interface PracticeResult {
  ok: true;
  reply: string;
  source: "ai" | "fallback";
  met: Record<string, boolean>;
  missing: string[];
  passed: boolean;
  gamification: EngineResult | null;
}

/**
 * The learner sends the prompt they built. Evaluation is deterministic (which parts are filled in); the practice
 * model writes the answer through the AI gateway (rate limit, PII gate, caps). If AI fails, the exercise's fallback
 * answer for that state is used, so the exercise always works.
 */
export async function sendPractice(lesson: unknown, rawParts: unknown): Promise<PracticeResult | Fail | { ok: false; error: "PII" }> {
  const parts = z.record(z.string().regex(/^[a-z]+$/), z.string().max(1_000)).safeParse(rawParts);
  const l = ref.safeParse(lesson);
  if (!l.success || !parts.success) return { ok: false, error: "INVALID" };
  let who;
  try {
    who = await actor();
  } catch (err) {
    return authFail(err);
  }
  const found = await resolveFlow(db(), l.data);
  if (!found) return { ok: false, error: "NOT_FOUND" };
  const lessonKey = l.data.kind === "db" ? l.data.slug : `demo:${l.data.spor}:${l.data.nr}`;
  const ex = found.flow.practice;
  const evaln = evaluatePractice(ex, parts.data);
  const prompt = assemblePrompt(ex, parts.data);
  if (!prompt) return { ok: false, error: "INVALID" };

  let reply = "", source: "ai" | "fallback" = "ai";
  try {
    const labels = (ids: string[]) => ids.map((id) => ex.parts.find((x) => x.id === id)?.label.toLowerCase() ?? id).join(", ") || "ingen";
    const present = ex.parts.filter((x) => evaln.met[x.id]).map((x) => x.id);
    const absent = ex.parts.filter((x) => !evaln.met[x.id]).map((x) => x.id);
    const g = await gateway();
    const stream = await g.prepareStream({
      feature: "SANDBOX_CHAT",
      promptKey: "practice-exercise",
      ...who,
      userText: prompt,
      dynamicContext: `${ex.systemPrompt}\nØvelse: ${ex.instruction}\nElevens prompt har: ${labels(present)}. ${absent.length ? `Den mangler: ${labels(absent)}. Svar derfor generelt og upersonligt, som en assistent der gætter. Nævn ALDRIG, at prompten mangler noget, og giv ingen råd om prompten. Det gør Miwa.` : "Den har alle dele. Svar kort og brugbart, præcis i det ønskede format."}`,
      dynamicContextLabel: "OPGAVE",
      messages: [{ role: "user", content: prompt }],
    });
    reply = (await stream.run({})).text.trim();
  } catch (err) {
    if (err instanceof GatewayError && (err.code === "PII_BLOCKED" || err.code === "PII_WARNING")) return { ok: false, error: "PII" };
    if (!(err instanceof GatewayError)) console.error("practice reply failed", err instanceof Error ? err.name : "unknown");
  }
  if (!reply) {
    reply = evaln.complete ? ex.fallback.good : ex.fallback.generic;
    source = "fallback";
  }

  const store = prismaStore(db());
  const results = [await recordEvent(store, who, "PRACTICE_SENT", { lesson: lessonKey, exercise: ex.id, strength: evaln.strength })];
  if (evaln.complete) results.push(await recordEvent(store, who, "PRACTICE_PASSED", { lesson: lessonKey, exercise: ex.id }, `practice:${lessonKey}:${ex.id}`));
  return { ok: true, reply, source, met: evaln.met, missing: evaln.missing, passed: evaln.complete, gamification: mergeResults(results) };
}
