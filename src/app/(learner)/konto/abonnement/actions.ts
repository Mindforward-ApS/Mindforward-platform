"use server";

import { redirect } from "next/navigation";
import { billingEnabled } from "@/server/billing/enabled";
import { requireActiveMembership } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { requestCancellation, resumeSubscription } from "@/server/billing/cancel";
import { portalUrl, startAddCard } from "@/server/billing/checkout";
import { billingDeps } from "@/server/billing/deps";
import { logger } from "@/server/observability/logger";

// OWNER or ADMIN may cancel, resume or manage payment (Marco 2026-11-11: "Admin kan også ændre"; was OWNER only,
// docs/00 § 10a). Same actions serve B2C and B2B; a PERSONAL org only has its OWNER.
function back(formData: FormData): string {
  return formData.get("from") === "virksomhed" ? "/virksomhed/abonnement" : "/konto/abonnement";
}

export async function confirmCancellation(formData: FormData) {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  const result = await requestCancellation(billingDeps(), { organizationId: ctx.membership.organizationId, user: { id: ctx.user.id, email: ctx.user.email } });
  redirect(`${back(formData)}?${result.ok ? "opsagt=1" : "fejl=opsig"}`);
}

export async function resume(formData: FormData) {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  const result = await resumeSubscription(billingDeps(), { organizationId: ctx.membership.organizationId, userId: ctx.user.id });
  redirect(`${back(formData)}?${result.ok ? "genoptaget=1" : "fejl=genoptag"}`);
}

export async function openPortal(formData: FormData) {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  if (!billingEnabled()) redirect("/hjem"); // billing is off while testers have free access
  const url = await portalUrl(billingDeps(), ctx.membership.organizationId, back(formData));
  redirect(url ?? back(formData));
}

/** "Tilføj kort": opens Stripe's secure card page; back on Indstillinger › Abonnement afterwards. */
export async function addCard() {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  if (!billingEnabled()) redirect("/hjem"); // billing is off while testers have free access
  const back = "/konto?fane=abonnement";
  let url: string | null = null;
  try {
    const result = await startAddCard(billingDeps(), { organizationId: ctx.membership.organizationId, user: { id: ctx.user.id, email: ctx.user.email }, returnPath: back });
    url = result.ok ? result.url : null;
  } catch (err) {
    // No Stripe keys (local preview) or Stripe down: back with a friendly message instead of an error page.
    logger.warn("billing.add_card_unavailable", { err });
  }
  redirect(url ?? `${back}&fejl=kort`);
}
