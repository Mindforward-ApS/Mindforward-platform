"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { setTool } from "@/server/kurser/catalog";
import { bedoemSvar, type Bedoemmelse } from "@/server/kurser/bedoem";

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
  return bedoemSvar({ userId: ctx.user.id, organizationId: ctx.membership.organizationId }, parsed.data);
}
