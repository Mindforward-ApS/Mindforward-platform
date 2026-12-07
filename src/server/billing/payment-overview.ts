import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { getStripe } from "./stripe";

// Payment card + recent payments for Indstillinger (Marco 2026-11-30). Read-only from Stripe: card brand, last 4
// digits, expiry and holder name of the customer's saved cards (Stripe never gives the full number), and the latest
// invoices. Returns null when there is no Stripe customer, Stripe is mocked, or the call fails — the page then shows
// an example, marked as such.

export interface PaymentOverview {
  cards: { id: string; brand: string; last4: string; exp: string; holder: string | null }[];
  payments: { id: string; title: string; date: Date; amount: number; currency: string; status: "betalt" | "afventer" | "fejlet" }[];
}

export async function paymentOverview(db: PrismaClient, organizationId: string): Promise<PaymentOverview | null> {
  const sub = await db.subscription.findFirst({ where: { organizationId }, orderBy: { createdAt: "desc" }, select: { stripeCustomerId: true } });
  if (!sub) return null;
  const stripe = getStripe();
  if (!stripe.paymentMethods || !stripe.invoicesList) return null;
  try {
    const [pms, invoices] = await Promise.all([
      stripe.paymentMethods.list({ customer: sub.stripeCustomerId, type: "card", limit: 2 }),
      stripe.invoicesList({ customer: sub.stripeCustomerId, limit: 5 }),
    ]);
    return {
      cards: pms.data.filter((p) => p.card).map((p) => ({
        id: p.id,
        brand: p.card!.brand,
        last4: p.card!.last4,
        exp: `${String(p.card!.exp_month).padStart(2, "0")}/${String(p.card!.exp_year).slice(-2)}`,
        holder: p.billing_details.name,
      })),
      payments: invoices.data.map((i) => ({
        id: i.id ?? i.number ?? String(i.created),
        title: i.lines.data[0]?.description ?? "Mindforward abonnement",
        date: new Date(i.created * 1000),
        amount: (i.status === "paid" ? i.amount_paid : i.amount_due) / 100,
        currency: i.currency.toUpperCase(),
        status: i.status === "paid" ? "betalt" : i.status === "uncollectible" ? "fejlet" : "afventer",
      })),
    };
  } catch {
    return null;
  }
}
