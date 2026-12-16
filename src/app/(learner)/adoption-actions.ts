"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { saveAdoption, saveFollowUp } from "@/server/adoption/service";

// Weekly AI check-in (Marco 2026-12-10; a row in Til dig since 2026-12-16): the employee's answers for this week. Companies only.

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

// Questions 2–4 (Marco 2026-12-10). The note is the employee's own words; admins never see it.
const followUp = z.union([
  z.object({ applied: z.enum(["YES", "SOME", "NO"]) }).strict(),
  z.object({ learnedNew: z.enum(["MANY", "ONE", "NONE"]) }).strict(),
  z.object({ note: z.string().trim().min(2).max(1000) }).strict(),
]);

/** Questions 2–4: "Har du brugt noget af det, du har lært her?", "Har du lært en ny skill eller funktion, du ikke
 *  kendte?" and "Hvordan har du implementeret det i dit arbejde?" (free text). */
export async function answerFollowUp(raw: unknown): Promise<{ ok: true } | Fail> {
  const parsed = followUp.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "INVALID" };
  const owner = await companyOwner();
  if ("ok" in owner) return owner;
  if (!(await saveFollowUp(db(), owner, parsed.data))) return { ok: false, error: "INVALID" };
  if ("note" in parsed.data) revalidatePath("/", "layout");
  return { ok: true };
}
