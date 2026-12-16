"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { billingEnabled } from "@/server/billing/enabled";
import { requireActiveMembership } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { requestCancellation, resumeSubscription } from "@/server/billing/cancel";
import { portalUrl, startAddCard, startB2BCheckout } from "@/server/billing/checkout";
import { changeSeats } from "@/server/billing/seats";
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

// Indstillinger › Abonnement (company owners/admins, Marco 2026-12-16): change the number of licences, buy licences,
// open Stripe's customer portal for card and billing details. Every action checks the role and that billing is on.

export type LicenceResult = { ok: true; url?: string } | { ok: false; error: string };

const seatsInput = z.coerce.number().int();
const RETURN = "/konto?fane=abonnement";

/** Active subscription: change the quantity in Stripe (the webhook moves seatLimit). */
export async function changeLicences(seats: number): Promise<LicenceResult> {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  if (!billingEnabled()) return { ok: false, error: "BILLING_OFF" };
  const parsed = seatsInput.safeParse(seats);
  if (!parsed.success) return { ok: false, error: "MIN_SEATS" };
  try {
    const result = await changeSeats(billingDeps(), { organizationId: ctx.membership.organizationId, userId: ctx.user.id, seats: parsed.data });
    if (!result.ok) return result;
  } catch (err) {
    logger.warn("billing.change_seats_failed", { err });
    return { ok: false, error: "STRIPE" };
  }
  revalidatePath("/konto");
  return { ok: true };
}

/** No paid subscription yet (or a trial): Stripe Checkout for the chosen number of licences, monthly or yearly. */
export async function buyLicences(seats: number, planKey: "B2B_MONTHLY" | "B2B_ANNUAL" = "B2B_MONTHLY"): Promise<LicenceResult> {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  if (!billingEnabled()) return { ok: false, error: "BILLING_OFF" };
  const parsed = seatsInput.safeParse(seats);
  if (!parsed.success) return { ok: false, error: "MIN_SEATS" };
  try {
    const result = await startB2BCheckout(billingDeps(), {
      organizationId: ctx.membership.organizationId,
      user: { id: ctx.user.id, email: ctx.user.email },
      planKey: z.enum(["B2B_MONTHLY", "B2B_ANNUAL"]).catch("B2B_MONTHLY").parse(planKey),
      seats: parsed.data,
      returnPath: RETURN,
    });
    return result.ok ? { ok: true, url: result.url } : result;
  } catch (err) {
    logger.warn("billing.buy_licences_failed", { err });
    return { ok: false, error: "STRIPE" };
  }
}

/** Stripe's customer portal: card, billing address, VAT number and invoices. The link is made per click. */
export async function billingPortal(): Promise<LicenceResult> {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  if (!billingEnabled()) return { ok: false, error: "BILLING_OFF" };
  try {
    const url = await portalUrl(billingDeps(), ctx.membership.organizationId, RETURN);
    return url ? { ok: true, url } : { ok: false, error: "NO_CUSTOMER" };
  } catch (err) {
    logger.warn("billing.portal_failed", { err });
    return { ok: false, error: "STRIPE" };
  }
}
