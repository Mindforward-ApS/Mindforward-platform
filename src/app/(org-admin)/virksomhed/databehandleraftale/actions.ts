"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import type { FormState } from "@/components/admin/action-form";

import { assertBusinessOrg, orgAdminErrorMessage } from "@/server/admin/context";
import { requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { acceptDpa, dpaAcceptInput } from "@/server/orgs/dpa";
import { getT } from "@/server/i18n/locale";

/** V8: the OWNER accepts the DPA on behalf of the company (docs/10 § 1.2). Evidence → AuditLog DPA_ACCEPTED. */
export async function acceptDataProcessingAgreement(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const ctx = await requireActiveMembership(["OWNER"]);
  await assertBusinessOrg(ctx.membership.organizationId);
  const t = (await getT()).orgAdmin.dpa;
  const parsed = dpaAcceptInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: t.invalid };
  const h = await headers();
  try {
    await acceptDpa(db(), {
      organizationId: ctx.membership.organizationId,
      userId: ctx.user.id,
      input: parsed.data,
      ip: h.get("x-vercel-forwarded-for") ?? h.get("x-forwarded-for"),
      userAgent: h.get("user-agent"),
    });
  } catch (err) {
    return { error: orgAdminErrorMessage(err) ?? (await getT()).orgAdmin.errors.generic };
  }
  // Came from the owner's onboarding (Inviter dit hold): straight back there to invite (FEJLLISTE 11).
  if (formData.get("fra") === "kom-i-gang") redirect("/kom-i-gang?trin=inviter");
  refresh();
  return { ok: t.submit };
}
