import "server-only";
import { serverEnv } from "@/lib/env";

/**
 * The one switch for everything about paying (Marco 2026-12-16): testers have free access while Stripe is not set up.
 * Off: no buy, checkout, trial, subscription or price element anywhere in the learner and admin UI, and the billing
 * pages (/koeb, /konto/abonnement, /virksomhed/abonnement) redirect. Set BILLING_ENABLED=1 when Stripe is live.
 */
export function billingEnabled(): boolean {
  return serverEnv().BILLING_ENABLED;
}
