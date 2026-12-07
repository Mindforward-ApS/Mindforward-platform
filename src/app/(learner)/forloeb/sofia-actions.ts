"use server";

import { z } from "zod";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { gateway, GatewayError } from "@/server/ai/gateway";

// Sofia in a lesson with real AI (Marco 2026-12-03, test phase): the practice model's reply to the learner's prompt,
// Sofia's assessment and the hint ladder. Every call authenticates first and goes through the AI gateway (rate limit,
// PII gate, daily cap, usage log without prompt text). On any failure the caller falls back to the example answers.

const lessonInput = z.object({
  lesson: z.string().max(200),
  task: z.string().max(1_500),
  know: z.array(z.string().max(300)).max(8).default([]),
  learnerContext: z.string().max(1_000).default(""),
});

const turns = z.array(z.object({ from: z.enum(["me", "ai"]), text: z.string().max(4_000) })).max(30);

export type SofiaFail = { ok: false; error: "UNAUTHORIZED" | "INVALID" | "PII" | "LIMIT" | "AI" };

async function actor() {
  const ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  return { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
}

function context(l: z.infer<typeof lessonInput>): string {
  return [
    `Lektion: ${l.lesson}`,
    l.know.length ? `Det lærer eleven: ${l.know.join(" · ")}` : "",
    `Opgave: ${l.task}`,
    l.learnerContext ? `Om eleven: ${l.learnerContext}` : "",
  ].filter(Boolean).join("\n");
}

function fail(err: unknown): SofiaFail {
  if (err instanceof AuthzError) return { ok: false, error: "UNAUTHORIZED" };
  if (err instanceof GatewayError) {
    if (err.code === "PII_BLOCKED" || err.code === "PII_WARNING") return { ok: false, error: "PII" };
    if (err.code === "RATE_LIMITED" || err.code === "USER_CAP") return { ok: false, error: "LIMIT" };
    return { ok: false, error: "AI" };
  }
  console.error("sofia action failed", err instanceof Error ? err.name : "unknown");
  return { ok: false, error: "AI" };
}

/** The practice model answers the learner's latest prompt (earlier turns give it the conversation). */
export async function sofiaReply(rawLesson: unknown, rawTurns: unknown): Promise<{ ok: true; text: string } | SofiaFail> {
  const l = lessonInput.safeParse(rawLesson), t = turns.safeParse(rawTurns);
  if (!l.success || !t.success || t.data.length === 0 || t.data.at(-1)?.from !== "me") return { ok: false, error: "INVALID" };
  try {
    const who = await actor();
    const g = await gateway();
    const last = t.data.at(-1)!.text;
    const stream = await g.prepareStream({
      feature: "SANDBOX_CHAT",
      promptKey: "sofia-reply",
      ...who,
      userText: last,
      dynamicContext: context(l.data),
      dynamicContextLabel: "OPGAVE",
      messages: t.data.map((m) => ({ role: m.from === "me" ? "user" as const : "assistant" as const, content: m.text })),
    });
    const r = await stream.run({});
    return { ok: true, text: r.text.trim() };
  } catch (err) {
    return fail(err);
  }
}

const assessment = z.object({
  outcome: z.enum(["loest", "naesten", "proev_igen"]),
  met: z.object({ modtager: z.boolean(), maal: z.boolean(), format: z.boolean() }),
  good: z.string().max(400),
  improve: z.string().max(400),
  suggestion: z.string().max(400),
});
export type SofiaAssessment = z.infer<typeof assessment>;

/** Sofia judges the learner's latest prompt against the lesson's three criteria. */
export async function sofiaAssess(rawLesson: unknown, prompt: unknown): Promise<{ ok: true; assessment: SofiaAssessment } | SofiaFail> {
  const l = lessonInput.safeParse(rawLesson), p = z.string().min(1).max(4_000).safeParse(prompt);
  if (!l.success || !p.success) return { ok: false, error: "INVALID" };
  try {
    const who = await actor();
    const g = await gateway();
    const r = await g.callStructured({
      feature: "GRADE_PROMPT_TASK",
      promptKey: "sofia-assess",
      ...who,
      userText: p.data,
      dynamicContext: context(l.data),
      dynamicContextLabel: "OPGAVE",
      messages: [{ role: "user", content: `Elevens seneste prompt:\n"""\n${p.data}\n"""` }],
      schema: assessment,
      toolName: "sofia_bedoemmelse",
    });
    return { ok: true, assessment: r.data };
  } catch (err) {
    return fail(err);
  }
}

/** One step of the hint ladder (1–3), built on what the learner has written so far. */
export async function sofiaHint(rawLesson: unknown, step: unknown, soFar: unknown): Promise<{ ok: true; text: string } | SofiaFail> {
  const l = lessonInput.safeParse(rawLesson), s = z.number().int().min(1).max(3).safeParse(step), w = z.string().max(4_000).safeParse(soFar ?? "");
  if (!l.success || !s.success || !w.success) return { ok: false, error: "INVALID" };
  try {
    const who = await actor();
    const g = await gateway();
    const stream = await g.prepareStream({
      feature: "SANDBOX_CHAT",
      promptKey: "sofia-hint",
      ...who,
      userText: w.data,
      dynamicContext: `${context(l.data)}\nTrin: ${s.data} af 3`,
      dynamicContextLabel: "OPGAVE",
      messages: [{ role: "user", content: w.data ? `Det har jeg skrevet indtil nu:\n"""\n${w.data}\n"""\nJeg har brug for hjælp (trin ${s.data}).` : `Jeg har ikke skrevet noget endnu. Jeg har brug for hjælp (trin ${s.data}).` }],
    });
    const r = await stream.run({});
    return { ok: true, text: r.text.trim() };
  } catch (err) {
    return fail(err);
  }
}
