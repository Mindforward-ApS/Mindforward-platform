"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { findLesson, kursus, setTool } from "@/server/kurser/catalog";
import { learnerRetning, mayOpenKursus } from "@/server/kurser/retning";
import { choiceItem, choicePrefix, choiceSlug, klikItem, klikPrefix, stepKey } from "@/lib/kurser-valg";
import { bedoemSvar, type Bedoemmelse } from "@/server/kurser/bedoem";
import { getLocale } from "@/server/i18n/locale";

// Kurser: skift værktøj (ChatGPT, Claude eller Copilot). Man ser kun det valgte værktøjs kursus og Forstå AI.

const input = z.enum(["chatgpt", "claude", "copilot"]);

export async function chooseTool(tool: string): Promise<{ ok: true } | { ok: false; error: "INVALID" | "UNAUTHORIZED" | "UNAVAILABLE" }> {
  let ctx;
  try {
    ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  } catch (err) {
    if (err instanceof AuthzError) return { ok: false, error: "UNAUTHORIZED" };
    throw err;
  }
  const parsed = input.safeParse(tool);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  try {
    await setTool(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }, parsed.data);
  } catch {
    return { ok: false, error: "UNAVAILABLE" };
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

// Sofia giver feedback på en fri opgave (fri opgave, ret prompten, hvad mangler).
const gradeInput = z.object({
  slug: z.enum(["forstaa-ai", "chatgpt", "claude", "copilot"]),
  key: z.string().regex(/^\d+-\d+$/),
  block: z.number().int().min(0).max(20),
  variant: z.enum(["own", "example"]),
  answer: z.string().trim().min(3).max(4000),
});

export async function gradeAnswer(raw: unknown): Promise<Bedoemmelse | { ok: false; error: "INVALID" | "UNAUTHORIZED" }> {
  let ctx;
  try {
    ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  } catch (err) {
    if (err instanceof AuthzError) return { ok: false, error: "UNAUTHORIZED" };
    throw err;
  }
  const parsed = gradeInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  // Only the learner's own tool course (and Forstå AI) can be answered (Marco 2026-12-15).
  if (!(await mayOpenKursus(db(), owner, kursus(parsed.data.slug)?.tool ?? null))) return { ok: false, error: "UNAUTHORIZED" };
  return bedoemSvar(owner, parsed.data, (await getLocale()), (await learnerRetning(db(), owner)).variant);
}

// KLIK SELV: an answer the learner picks (fx abonnement, Copilot-licens). Checked against the lesson on the server, and
// it replaces the learner's earlier answer to the same step.
const choiceInput = z.object({
  slug: z.enum(["forstaa-ai", "chatgpt", "claude", "copilot"]),
  key: z.string().regex(/^\d+-\d+$/),
  block: z.number().int().min(0).max(30),
  step: z.number().int().min(0).max(30),
  answer: z.string().trim().min(1).max(200),
});

export async function saveChoice(raw: unknown): Promise<{ ok: true } | { ok: false; error: "INVALID" | "UNAUTHORIZED" }> {
  let ctx;
  try {
    ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  } catch (err) {
    if (err instanceof AuthzError) return { ok: false, error: "UNAUTHORIZED" };
    throw err;
  }
  const parsed = choiceInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  const { slug, key, block, step, answer } = parsed.data;
  if (!(await mayOpenKursus(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }, kursus(slug)?.tool ?? null))) return { ok: false, error: "UNAUTHORIZED" };
  const found = findLesson(slug, key);
  const b = found?.lesson.blocks[block];
  const s = b?.kind === "klik" ? b.steps[step] : undefined;
  if (!found || !s?.choices?.some((c) => choiceSlug(c) === choiceSlug(answer))) return { ok: false, error: "INVALID" };
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const k = stepKey(block, step);
  await db().$transaction([
    db().kursusFremdrift.deleteMany({ where: { ...owner, itemId: { startsWith: choicePrefix(found.lesson.id, k) } } }),
    db().kursusFremdrift.create({ data: { ...owner, itemId: choiceItem(found.lesson.id, k, answer) } }),
  ]);
  return { ok: true };
}

// PRØV SELV click simulation: how it went (selv, hint or løsning) and the misses per step, for the learner's progress and
// to see where learners get stuck. Only lessons with a KLIK SELV block; the latest run replaces the earlier one.
const klikInput = z.object({
  slug: z.enum(["forstaa-ai", "chatgpt", "claude", "copilot"]),
  key: z.string().regex(/^\d+-\d+$/),
  outcome: z.enum(["selv", "hint", "loesning"]),
  misses: z.array(z.number().int().min(0).max(999)).min(1).max(40),
  secs: z.number().min(0).max(86_400),
});

export async function saveKlikResult(raw: unknown): Promise<{ ok: true } | { ok: false; error: "INVALID" | "UNAUTHORIZED" }> {
  let ctx;
  try {
    ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  } catch (err) {
    if (err instanceof AuthzError) return { ok: false, error: "UNAUTHORIZED" };
    throw err;
  }
  const parsed = klikInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  const { slug, key, outcome, misses, secs } = parsed.data;
  if (!(await mayOpenKursus(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }, kursus(slug)?.tool ?? null))) return { ok: false, error: "UNAUTHORIZED" };
  const found = findLesson(slug, key);
  if (!found || !found.lesson.blocks.some((b) => b.kind === "klik")) return { ok: false, error: "INVALID" };
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  await db().$transaction([
    db().kursusFremdrift.deleteMany({ where: { ...owner, itemId: { startsWith: klikPrefix(found.lesson.id) } } }),
    db().kursusFremdrift.create({ data: { ...owner, itemId: klikItem(found.lesson.id, outcome, misses, secs) } }),
  ]);
  return { ok: true };
}
