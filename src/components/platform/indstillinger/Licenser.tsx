"use client";

// Indstillinger › Abonnement for company owners/admins (Marco 2026-12-16): "det skal være pænt, hvor man kan se en
// status over sit aktive abonnement og vælge at opgradere til flere licenser" + fakturaer der laves automatisk hver
// måned. One status card, one card to change the number of licences (the only primary button on the page) and the
// invoices Stripe made. While billing is off (testers): only the status with "Gratis testperiode" and the licence count.
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MinusIcon, PlusIcon } from "@phosphor-icons/react";
import { billingPortal, buyLicences, changeLicences } from "@/app/(learner)/konto/abonnement/actions";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { decideSeatChange, periodNetOre, seatQuote } from "@/lib/billing/seat-quote";
import { billingRules } from "@/lib/config/plans";
import { format, intlTag } from "@/lib/i18n/client";

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const GHOST = "inline-flex h-9 items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3.5 text-[13px] font-semibold transition hover:border-[#141416]/30 disabled:opacity-60";
const PILL = "rounded-[6px] bg-[#141416]/[0.06] px-2 py-0.5 text-[12px] font-semibold text-heading/75";

type InvoiceStatus = "paid" | "open" | "uncollectible" | "void" | "draft";

export interface LicensData {
  /** free = billing off (testers); live = buy/change allowed; readonly = billing on but Stripe is not set up. */
  mode: "free" | "live" | "readonly";
  status: "ACTIVE" | "TRIALING" | "PAST_DUE" | "CANCELED" | "PAUSED" | "INCOMPLETE" | "INCOMPLETE_EXPIRED" | "UNPAID" | "NONE";
  planKey: "B2B_MONTHLY" | "B2B_ANNUAL" | "B2C_MONTHLY" | null;
  cancelAtPeriodEnd: boolean;
  trialEnd: string | null;
  periodStart: string | null;
  periodEnd: string | null;
  unitAmountOre: number;
  seats: { used: number; limit: number; quantity: number | null };
  nextInvoice: { date: string; netOre: number; grossOre: number } | null;
  paymentMethod: { brand: string; last4: string; exp: string } | null;
  invoices: { id: string; number: string | null; date: string; totalOre: number; status: InvoiceStatus; url: string | null }[];
  billing: { cvr: string | null; email: string | null; hasCustomer: boolean };
  /** Net price per licence: monthly and yearly (yearly = 10 months, "2 måneder gratis"). */
  prices: { monthlyOre: number; annualOre: number };
}

type B2BPlan = "B2B_MONTHLY" | "B2B_ANNUAL";

const BRANDS: Record<string, string> = { visa: "Visa", mastercard: "Mastercard", amex: "American Express", dankort: "Dankort" };

export function Licenser({ data }: { data: LicensData }) {
  const all = useT();
  const t = all.pages.settings.licences;
  const tag = intlTag(useLocale());
  const router = useRouter();
  const kr = (ore: number) => new Intl.NumberFormat(tag, { style: "currency", currency: "DKK" }).format(ore / 100);
  const day = (iso: string) => new Date(iso).toLocaleDateString(tag, { day: "numeric", month: "short", year: "numeric" });

  const free = data.mode === "free";
  const active = data.status === "ACTIVE";
  // Buying works with no subscription, after it ended, or to convert a trial (Stripe Checkout).
  const canBuy = ["NONE", "TRIALING", "CANCELED", "PAUSED", "INCOMPLETE_EXPIRED"].includes(data.status);
  const showStepper = data.mode === "live" && (active || canBuy) && !data.cancelAtPeriodEnd;
  const current = active ? (data.seats.quantity ?? data.seats.limit) : 0;
  const min = Math.max(billingRules.b2bMinSeats, data.seats.used);
  const [seats, setSeats] = useState(() => Math.min(billingRules.b2bMaxSeats, Math.max(min, active ? current : data.seats.limit)));
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  // Active subscription: its own plan. Buying: the customer chooses monthly or yearly (2 months free).
  const [plan, setPlan] = useState<B2BPlan>(active && data.planKey === "B2B_ANNUAL" ? "B2B_ANNUAL" : "B2B_MONTHLY");
  const yearly = plan === "B2B_ANNUAL";
  const unit = yearly ? data.prices.annualOre : data.prices.monthlyOre;
  const yearlySaving = periodNetOre(data.prices.monthlyOre, seats) * 12 - periodNetOre(data.prices.annualOre, seats);
  const [pending, start] = useTransition();

  const quote = useMemo(
    () => seatQuote({ unitAmountOre: unit, current: active ? current : 0, next: seats, periodStart: active && data.periodStart ? new Date(data.periodStart) : null, periodEnd: active && data.periodEnd ? new Date(data.periodEnd) : null }),
    [unit, data.periodStart, data.periodEnd, active, current, seats],
  );
  const invalid = decideSeatChange({ seats, current: active ? current : -1, used: data.seats.used });
  const errorText = (code: string) => {
    const e = t.errors as Record<string, string>;
    return format(e[code] ?? t.errors.generic, { min: billingRules.b2bMinSeats, used: data.seats.used, max: billingRules.b2bMaxSeats });
  };

  const submit = () =>
    start(async () => {
      setMsg(null);
      const r = active ? await changeLicences(seats) : await buyLicences(seats, plan);
      if (!r.ok) return setMsg({ ok: false, text: errorText(r.error) });
      if (r.url) return window.location.assign(r.url);
      setMsg({ ok: true, text: format(t.saved, { n: seats }) });
      router.refresh();
    });
  const portal = () =>
    start(async () => {
      const r = await billingPortal();
      if (r.ok && r.url) window.location.assign(r.url);
      else if (!r.ok) setMsg({ ok: false, text: errorText(r.error) });
    });

  const statusLabel = free ? t.freeStatus : all.billing.status[data.status];
  const planName = free || !data.planKey ? t.freePlan : all.billing.planNames[data.planKey];
  const pct = data.seats.limit > 0 ? Math.min(100, Math.round((data.seats.used / data.seats.limit) * 100)) : 0;

  const cells: { k: string; v: React.ReactNode; sub?: React.ReactNode; testId?: string }[] = [
    { k: t.plan, v: planName },
    {
      k: t.licences,
      v: format(t.used, { used: data.seats.used, limit: data.seats.limit }),
      sub: <span aria-hidden className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[#141416]/[0.08]"><span data-ink className="block h-full rounded-full bg-[var(--pf-201613)]" style={{ width: `${pct}%` }} /></span>,
      testId: "licences-used",
    },
  ];
  if (!free) {
    cells.push({
      k: t.nextInvoice,
      v: data.nextInvoice ? day(data.nextInvoice.date) : t.none,
      sub: data.nextInvoice ? <span className="text-[12.5px] text-heading/60">{format(t.inclVat, { amount: kr(data.nextInvoice.grossOre) })}</span> : undefined,
      testId: "next-invoice",
    });
    cells.push({
      k: t.payment,
      v: data.paymentMethod ? `${BRANDS[data.paymentMethod.brand] ?? data.paymentMethod.brand} •••• ${data.paymentMethod.last4}` : t.noCard,
      sub: data.paymentMethod ? <span className="text-[12.5px] text-heading/60">{data.paymentMethod.exp}</span> : undefined,
    });
  }

  return (
    <div className="flex flex-col gap-3" data-testid="licences">
      {/* Status */}
      <section className={`${CARD} px-5 py-4`}>
        <div data-tour="lic-status" className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[17px] font-bold">{all.pages.settings.subscription.title}</h2>
            <span className={PILL} data-testid="subscription-status">{statusLabel}</span>
          </div>
          {data.mode === "live" && data.billing.hasCustomer && <button type="button" onClick={portal} disabled={pending} className={GHOST}>{t.portal}</button>}
        </div>
        {free && <p className="mt-1 text-[13px] text-heading/60">{t.freeLead}</p>}
        {data.cancelAtPeriodEnd && data.periodEnd && <p className="mt-1 text-[13px] text-heading/60">{format(t.endsOn, { date: day(data.periodEnd) })}</p>}
        {data.status === "TRIALING" && data.trialEnd && <p className="mt-1 text-[13px] text-heading/60">{format(t.trialEnds, { date: day(data.trialEnd) })}</p>}
        <dl data-tour="lic-licenser" className={`mt-4 grid gap-3 ${free ? "sm:grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
          {cells.map((c) => (
            <div key={c.k} className="rounded-[10px] bg-[#f7f7f8] px-4 py-3">
              <dt className="text-[12.5px] text-heading/60">{c.k}</dt>
              <dd className="mt-0.5 text-[15px] font-bold tabular-nums" data-testid={c.testId}>{c.v}</dd>
              {c.sub && <dd>{c.sub}</dd>}
            </div>
          ))}
        </dl>
        {!free && data.billing.cvr && <p className="mt-3 text-[12.5px] text-heading/55">{t.cvr} {data.billing.cvr}{data.billing.email ? ` · ${data.billing.email}` : ""}</p>}
      </section>

      {/* Change / buy licences */}
      {showStepper && (
        <section className={`${CARD} px-5 py-4`} data-testid="licence-stepper" data-tour="lic-tilfoej">
          <h2 className="text-[17px] font-bold">{active ? t.changeTitle : t.buyTitle}</h2>
          <p className="mt-0.5 text-[13px] text-heading/60">{format(t.rules, { min: billingRules.b2bMinSeats, used: data.seats.used })}</p>
          {!active && (
            <div className="mt-4 inline-flex rounded-[8px] border border-[#e6e6e9] p-0.5" role="radiogroup" aria-label={t.period} data-testid="plan-choice">
              {(["B2B_MONTHLY", "B2B_ANNUAL"] as const).map((k) => (
                <button key={k} type="button" role="radio" aria-checked={plan === k} onClick={() => setPlan(k)}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-[6px] px-3 text-[13px] font-semibold transition ${plan === k ? "bg-[#141416]/[0.08]" : "text-heading/65 hover:text-heading"}`}>
                  {k === "B2B_ANNUAL" ? t.annual : t.monthly}
                  {k === "B2B_ANNUAL" && <span className="rounded-[4px] border border-[#141416]/15 px-1.5 text-[11px] font-semibold">{t.twoMonthsFree}</span>}
                </button>
              ))}
            </div>
          )}
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2" role="group" aria-label={t.stepper}>
              <button type="button" onClick={() => setSeats((n) => Math.max(min, n - 1))} disabled={seats <= min || pending} aria-label={t.fewer} className="grid size-10 place-items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white transition hover:border-[#141416]/30 disabled:opacity-40"><MinusIcon size={16} weight="bold" /></button>
              <input
                type="number" inputMode="numeric" min={min} max={billingRules.b2bMaxSeats} value={seats} aria-label={t.stepper} data-testid="seat-input"
                onChange={(e) => { const n = Number(e.target.value); if (Number.isFinite(n)) setSeats(Math.round(n)); }}
                className="h-10 w-16 rounded-[8px] border border-[#e6e6e9] bg-pf-white text-center text-[16px] font-bold tabular-nums outline-none [appearance:textfield] focus:border-[#141416]/40 [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button type="button" onClick={() => setSeats((n) => Math.min(billingRules.b2bMaxSeats, n + 1))} disabled={seats >= billingRules.b2bMaxSeats || pending} aria-label={t.more} className="grid size-10 place-items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white transition hover:border-[#141416]/30 disabled:opacity-40"><PlusIcon size={16} weight="bold" /></button>
            </div>
            <div className="min-w-0 flex-1 leading-tight" aria-live="polite">
              <p className="text-[12.5px] text-heading/60">{t.newPrice}</p>
              <p className="text-[15px] font-bold tabular-nums" data-testid="seat-price">{format(yearly ? t.perYear : t.perMonth, { amount: kr(quote.periodNetOre) })}</p>
              <p className="text-[12.5px] text-heading/60 tabular-nums">{format(t.perSeat, { amount: kr(quote.perSeatNetOre) })} · {format(t.inclVat, { amount: kr(quote.periodGrossOre) })}</p>
            </div>
            <button type="button" onClick={submit} disabled={pending || Boolean(invalid)} data-testid="seat-save" data-ink
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white transition disabled:opacity-50" style={{ background: "var(--pf-201613)" }}>
              {format(active ? t.save : t.buy, { n: seats })}
            </button>
          </div>
          {!active && yearly && yearlySaving > 0 && <p className="mt-3 text-[12.5px] leading-snug text-heading/70" data-testid="annual-saving">{format(t.annualSaving, { amount: kr(yearlySaving) })}</p>}
          {active && quote.direction !== "same" && (
            <p className="mt-3 text-[12.5px] leading-snug text-heading/70" data-testid="seat-proration">
              {quote.direction === "up" ? format(t.prorationUp, { amount: kr(quote.prorationNetOre) }) : t.prorationDown}
            </p>
          )}
          {seats >= billingRules.b2bMaxSeats && <p className="mt-2 text-[12.5px] text-heading/60">{format(t.contact, { max: billingRules.b2bMaxSeats })}</p>}
          {msg && <p role={msg.ok ? "status" : "alert"} className={`mt-3 text-[13px] font-semibold ${msg.ok ? "text-heading/75" : "text-[#b42318]"}`} data-testid="seat-message">{msg.text}</p>}
        </section>
      )}

      {/* Invoices */}
      {!free && (
        <section className={`${CARD} px-5 py-4`} data-testid="invoices" data-tour="lic-fakturaer">
          <h2 className="text-[17px] font-bold">{t.invoices}</h2>
          <p className="mt-0.5 text-[13px] text-heading/60">{data.billing.email ? format(t.invoicesLead, { email: data.billing.email }) : t.invoicesLeadNoEmail}</p>
          {data.invoices.length === 0 ? (
            <p className="mt-3 text-[13px] text-heading/60">{t.noInvoices}</p>
          ) : (
            <table className="mt-3 w-full text-left text-[13.5px]">
              <thead className="text-[12px] text-heading/55">
                <tr className="border-b border-[#141416]/[0.06]">
                  <th scope="col" className="py-2 font-semibold">{t.date}</th>
                  <th scope="col" className="hidden py-2 font-semibold sm:table-cell">{t.number}</th>
                  <th scope="col" className="py-2 text-right font-semibold">{t.amount}</th>
                  <th scope="col" className="py-2 pl-4 font-semibold">{t.status}</th>
                  <th scope="col" className="py-2"><span className="sr-only">{t.open}</span></th>
                </tr>
              </thead>
              <tbody>
                {data.invoices.map((i) => (
                  <tr key={i.id} className="border-b border-[#141416]/[0.06] last:border-0">
                    <td className="py-2.5 tabular-nums">{day(i.date)}</td>
                    <td className="hidden py-2.5 font-mono text-[12.5px] text-heading/70 sm:table-cell">{i.number ?? "–"}</td>
                    <td className="py-2.5 text-right font-semibold tabular-nums">{kr(i.totalOre)}</td>
                    <td className="py-2.5 pl-4"><span className={PILL}>{t.invoiceStatus[i.status]}</span></td>
                    <td className="py-2.5 text-right">{i.url && <a href={i.url} target="_blank" rel="noreferrer" className="text-[13px] font-semibold hover:underline">{t.open}</a>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}
    </div>
  );
}
