"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { saveAdoption, saveApplied } from "@/server/adoption/service";

// AI-adoption card in the sidebar (Marco 2026-12-10): the employee's answer for this week. Companies only.

const input = z.enum(["OFTEN", "ONCE", "NOT_YET"]);

type Fail = { ok: false; error: "INVALID" | "UNAUTHORIZED" | "NOT_BUSINESS" };

/** The signed-in employee's company, or why not. */
async function companyOwner(): Promise<{ userId: string; organizationId: string } | Fail> {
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
  return { userId: ctx.user.id, organizationId };
}

/** First question: "Har du brugt AI i dit arbejde denne uge?" */
export async function answerAdoption(raw: unknown): Promise<{ ok: true } | Fail> {
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  const owner = await companyOwner();
  if ("ok" in owner) return owner;
  await saveAdoption(db(), owner, parsed.data);
  // "Ikke endnu" ends the check-in; otherwise the second question follows before the card refreshes.
  if (parsed.data === "NOT_YET") revalidatePath("/", "layout");
  return { ok: true };
}

const appliedInput = z.enum(["YES", "SOME", "NO"]);

/** Second question: "Har du brugt noget af det, du har lært her?" */
export async function answerApplied(raw: unknown): Promise<{ ok: true } | Fail> {
  const parsed = appliedInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  const owner = await companyOwner();
  if ("ok" in owner) return owner;
  if (!(await saveApplied(db(), owner, parsed.data))) return { ok: false, error: "INVALID" };
  revalidatePath("/", "layout");
  return { ok: true };
}
