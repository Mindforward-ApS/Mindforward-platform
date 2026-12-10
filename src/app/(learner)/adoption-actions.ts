"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { saveAdoption } from "@/server/adoption/service";

// AI-adoption card in the sidebar (Marco 2026-12-10): the employee's answer for this week. Companies only.

const input = z.enum(["OFTEN", "ONCE", "NOT_YET"]);

export async function answerAdoption(raw: unknown): Promise<{ ok: true } | { ok: false; error: "INVALID" | "UNAUTHORIZED" | "NOT_BUSINESS" }> {
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  let ctx;
  try {
    ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  } catch (err) {
    if (err instanceof AuthzError) return { ok: false, error: "UNAUTHORIZED" };
    throw err;
  }
  const organizationId = ctx.membership.organizationId;
  const org = await db().organization.findUnique({ where: { id: organizationId }, select: { type: true } });
  if (org?.type !== "BUSINESS") return { ok: false, error: "NOT_BUSINESS" };
  await saveAdoption(db(), { userId: ctx.user.id, organizationId }, parsed.data);
  revalidatePath("/", "layout");
  return { ok: true };
}
