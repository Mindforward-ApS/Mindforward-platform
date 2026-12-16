import "server-only";
import type { SubscriptionStatus } from "@/generated/prisma/client";
import { periodNetOre } from "@/lib/billing/seat-quote";
import { logger } from "@/server/observability/logger";
import { nowOf, type BillingDeps } from "./deps";
import { currentSubscription } from "./entitlements";
import { isPaidPlanKey, loadDisplayPlan, type PaidPlanKey } from "./plans";
import { seatUsage } from "./seats";
import { addVat } from "./vat";

// Indstillinger › Abonnement for company owners/admins (Marco 2026-12-16): one status card (plan, status, licences,
// next invoice, card) and the invoices Stripe made. Status and licences come from our DB (written by the webhook);
// card and invoices are read from Stripe per view and never stored. Stripe failing never breaks the page.

export type InvoiceStatus = "paid" | "open" | "uncollectible" | "void" | "draft";

export interface BillingOverview {
  status: SubscriptionStatus | "NONE";
  planKey: PaidPlanKey | null;
  cancelAtPeriodEnd: boolean;
  trialEnd: Date | null;
  periodStart: Date | null;
  periodEnd: Date | null;
  /** Net price per licence per period from the plan (before the volume discount). */
  unitAmountOre: number;
  seats: { used: number; limit: number; quantity: number | null };
  nextInvoice: { date: Date; netOre: number; grossOre: number } | null;
  paymentMethod: { brand: string; last4: string; exp: string } | null;
  invoices: { id: string; number: string | null; date: Date; totalOre: number; status: InvoiceStatus; url: string | null; pdf: string | null }[];
  billing: { cvr: string | null; email: string | null; hasCustomer: boolean };
}

const OPEN: SubscriptionStatus[] = ["ACTIVE", "TRIALING", "PAST_DUE"];

export async function billingOverview(deps: BillingDeps, organizationId: string): Promise<BillingOverview> {
  const [org, sub, used] = await Promise.all([
    deps.db.organization.findUniqueOrThrow({ where: { id: organizationId }, select: { seatLimit: true, cvr: true, billingEmail: true, stripeCustomerId: true } }),
    currentSubscription(deps.db, organizationId),
    seatUsage(deps.db, organizationId, nowOf(deps)),
  ]);
  const planKey = sub && isPaidPlanKey(sub.planKey) ? sub.planKey : null;
  const plan = await loadDisplayPlan(deps.db, planKey ?? "B2B_MONTHLY");

  let nextInvoice: BillingOverview["nextInvoice"] = null;
  if (sub && OPEN.includes(sub.status) && !sub.cancelAtPeriodEnd) {
    const date = sub.status === "TRIALING" ? (sub.trialEnd ?? sub.currentPeriodEnd) : sub.currentPeriodEnd;
    if (date) {
      const net = periodNetOre(plan.unitAmountOre, sub.quantity);
      nextInvoice = { date, netOre: net, grossOre: addVat(net).grossOre };
    }
  }

  const customer = org.stripeCustomerId ?? sub?.stripeCustomerId ?? null;
  let paymentMethod: BillingOverview["paymentMethod"] = null;
  let invoices: BillingOverview["invoices"] = [];
  if (customer && deps.stripe.paymentMethods && deps.stripe.invoicesList) {
    try {
      const [pms, list] = await Promise.all([
        deps.stripe.paymentMethods.list({ customer, type: "card", limit: 1 }),
        deps.stripe.invoicesList({ customer, limit: 12 }),
      ]);
      const card = pms.data[0]?.card;
      if (card) paymentMethod = { brand: card.brand, last4: card.last4, exp: `${String(card.exp_month).padStart(2, "0")}/${String(card.exp_year).slice(-2)}` };
      invoices = list.data
        .filter((i) => i.status && i.status !== "draft")
        .map((i) => ({
          id: i.id ?? String(i.created),
          number: i.number ?? null,
          date: new Date(i.created * 1000),
          totalOre: i.total,
          status: (i.status ?? "open") as InvoiceStatus,
          url: i.hosted_invoice_url ?? null,
          pdf: i.invoice_pdf ?? null,
        }));
    } catch (err) {
      logger.warn("billing.overview_stripe_failed", { organizationId, err });
    }
  }

  return {
    status: sub?.status ?? "NONE",
    planKey,
    cancelAtPeriodEnd: sub?.cancelAtPeriodEnd ?? false,
    trialEnd: sub?.trialEnd ?? null,
    periodStart: sub?.currentPeriodStart ?? null,
    periodEnd: sub?.currentPeriodEnd ?? null,
    unitAmountOre: plan.unitAmountOre,
    seats: { used, limit: org.seatLimit, quantity: sub ? sub.quantity : null },
    nextInvoice,
    paymentMethod,
    invoices,
    billing: { cvr: org.cvr, email: org.billingEmail, hasCustomer: Boolean(customer) },
  };
}
