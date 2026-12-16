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

/** Stripe can be called: the fake (STRIPE_MOCK) or a real secret key. Without it the UI shows status only, no buttons. */
export function stripeReady(): boolean {
  const env = serverEnv();
  return env.STRIPE_MOCK || Boolean(env.STRIPE_SECRET_KEY && env.STRIPE_SECRET_KEY !== "sk_test_" && env.STRIPE_SECRET_KEY !== "sk_live_");
}
