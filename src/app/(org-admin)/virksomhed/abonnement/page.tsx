import { redirect } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { PfSubmit } from "@/components/admin/PfSubmit";
import { AdminTabs } from "@/components/platform/shell/AdminTabs";
import { format } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { guardPage } from "@/server/auth/page-guard";
import { billingEnabled } from "@/server/billing/enabled";
import { billingRules, describePrice, loadDisplayPlan } from "@/server/billing/plans";
import { seatUsage } from "@/server/billing/seats";
import { formatDate } from "@/server/billing/time";
import { subscriptionView } from "@/server/billing/view";
import { db } from "@/server/db";
import { openPortal, resume } from "../../../(learner)/konto/abonnement/actions";
import { buyB2B, startTrial, updateSeats } from "./actions";
import { getT } from "@/server/i18n/locale";

type Search = { fejl?: string; proeve?: string; pladser?: string; opsagt?: string; genoptaget?: string; tak?: string };

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";

const ERRORS = {
  INVALID_CVR: "cvr",
  TRIAL_USED: "trialUsed",
  MIN_SEATS: "minSeats",
  BELOW_USED: "belowUsed",
  ALREADY_SUBSCRIBED: "hasSubscription",
  CONTACT_SALES: "contactSales",
} as const;

async function Content({ searchParams }: { searchParams: Promise<Search> }) {
  const t = (await getT()).billing;
  const b = t.business;
  const s = (await getT()).orgAdmin.subscription;
  const ctx = await guardPage(() => requireActiveMembership(ADMIN_ROLES), "/virksomhed/abonnement");
  // Billing is off while testers have free access (BILLING_ENABLED, Marco 2026-12-16).
  if (!billingEnabled()) redirect("/virksomhed");
  const orgId = ctx.membership.organizationId;
  const sp = await searchParams;
  const v = await subscriptionView(db(), orgId);
  if (v.org.type !== "BUSINESS") redirect("/konto/abonnement");
  // OWNER and ADMIN both manage billing (Marco 2026-11-11).
  const isOwner = ctx.membership.role === "OWNER" || ctx.membership.role === "ADMIN";
  const used = await seatUsage(db(), orgId);
  const [monthly, annual] = await Promise.all([loadDisplayPlan(db(), "B2B_MONTHLY"), loadDisplayPlan(db(), "B2B_ANNUAL")]);
  const errorKey = sp.fejl && sp.fejl in ERRORS ? ERRORS[sp.fejl as keyof typeof ERRORS] : undefined;
  const status = v.sub?.status ?? null;
  const trialing = v.live && status === "TRIALING";
  const active = v.live && status !== "TRIALING";
  const minSeats = Math.max(billingRules.b2bMinSeats, monthly.minSeats);
  const trialOffered = isOwner && !v.sub;

  const input = "h-10 w-full rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[14px] text-heading outline-none focus:border-[#141416]/40";
  const label = "mb-1 block text-[13px] font-semibold";
  const note = (tone: "error" | "success" | "info", text: string) => (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-[8px] border bg-pf-white px-4 py-2.5 text-[13.5px] ${tone === "error" ? "border-[#EC333B]/30 text-[#b42318]" : tone === "success" ? "border-[#2f9b67]/30 text-[#1f6f49]" : "border-[var(--pf-ebe4e0)] text-heading/75"}`}>{text}</p>
  );

  // The trial is the main action when it is on offer; buying is then the secondary choice.
  const buyForm = (primary: boolean) => (
    <form action={buyB2B} className="mt-3 flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label><span className={label}>{b.planLabel}</span>
          <select name="planKey" defaultValue="B2B_MONTHLY" className={input}>
            <option value="B2B_MONTHLY">{`${t.planNames.B2B_MONTHLY}: ${describePrice(monthly).headline}`}</option>
            <option value="B2B_ANNUAL">{`${t.planNames.B2B_ANNUAL}: ${describePrice(annual).headline}`}</option>
          </select>
        </label>
        <label><span className={label}>{format(b.seatsLabel, { min: minSeats })}</span>
          <input name="seats" type="number" min={Math.max(minSeats, used)} max={billingRules.b2bMaxSeats} defaultValue={Math.max(minSeats, used)} required className={`${input} tabular-nums`} />
        </label>
      </div>
      <div className="rounded-[8px] bg-[#f4f4f6] px-4 py-2.5">
        <p className="text-[15px] font-semibold">{describePrice(monthly).headline}</p>
        <p className="text-[12.5px] text-heading/60">{b.renewLine}</p>
      </div>
      <div><PfSubmit tone={primary ? "orange" : "white"}>{b.buy}</PfSubmit></div>
    </form>
  );

  const hasManage = isOwner && (v.canCancel || v.canResume || active);
  const rows = [
    { label: t.account.plan, value: v.sub ? v.planName : b.noSubscription },
    { label: t.account.status, value: v.statusName, testId: "subscription-status" },
    { label: t.account.seats, value: format(t.account.seatsUsed, { used, limit: v.entitlements.seatLimit }), testId: "seats" },
    ...(v.live && v.endDate ? [{ label: trialing ? t.account.trialEnds : v.sub?.cancelAtPeriodEnd ? t.account.endsOn : t.account.renewsOn, value: v.endDate }] : []),
  ];
  const buyTitle = isOwner && trialing && v.sub?.trialEnd ? b.convertTitle : b.buyTitle;
  const showBuy = (isOwner && trialing && v.sub?.trialEnd) || (isOwner && !v.live && v.sub) || trialOffered;

  return (
    <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <AdminTabs />
      <div>
        <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{b.title}</h1>
        <p className="mt-1 text-[14px] text-heading/65">{s.lead}</p>
      </div>
      {errorKey && note("error", format(b.errors[errorKey], { min: minSeats, used }))}
      {sp.fejl && !errorKey && note("error", b.errors.generic)}
      {sp.proeve && note("success", b.trialStarted)}
      {sp.pladser && note("success", b.seatsChanged)}
      {sp.genoptaget && note("success", t.account.resumed)}
      {v.entitlements.readOnly && note("error", b.readOnly)}
      {!isOwner && note("info", b.ownerOnly)}

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-2">
        <div className="flex min-h-0 flex-col gap-4">
          <section className={`${CARD} px-5 py-[clamp(12px,2vh,20px)]`}>
            <h2 className="text-[16px] font-bold">{s.summaryTitle}</h2>
            <dl className="mt-2">
              {rows.map((r) => (
                <div key={r.label} className="flex items-baseline justify-between gap-4 border-t border-[#141416]/[0.06] py-2.5 text-[14px] first:border-0">
                  <dt className="text-heading/60">{r.label}</dt>
                  <dd className="text-right font-semibold tabular-nums" data-testid={r.testId}>{r.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {isOwner && active && (
            <section className={`${CARD} px-5 py-[clamp(12px,2vh,20px)]`}>
              <h2 className="text-[16px] font-bold">{b.seatsTitle}</h2>
              <form action={updateSeats} className="mt-3 flex items-end gap-2.5">
                <label className="w-48"><span className={label}>{format(b.seatsLabel, { min: minSeats })}</span>
                  <input name="seats" type="number" min={Math.max(minSeats, used)} max={billingRules.b2bMaxSeats} defaultValue={v.sub?.quantity ?? minSeats} required className={`${input} tabular-nums`} />
                </label>
                <PfSubmit tone="ink">{b.changeSeats}</PfSubmit>
              </form>
            </section>
          )}

          {hasManage && (
            <section className={`${CARD} px-5 py-[clamp(12px,2vh,20px)]`}>
              <h2 className="text-[16px] font-bold">{s.manageTitle}</h2>
              {v.canResume && v.endDate && <p className="mt-1 text-[13px] text-heading/65">{format(t.account.canceledNotice, { date: v.endDate })}</p>}
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {active && (
                  <form action={openPortal}>
                    <input type="hidden" name="from" value="virksomhed" />
                    <PfSubmit tone="white">{t.account.portal}</PfSubmit>
                  </form>
                )}
                {v.canResume && (
                  <form action={resume}>
                    <input type="hidden" name="from" value="virksomhed" />
                    <PfSubmit tone="white">{t.account.resume}</PfSubmit>
                  </form>
                )}
                {v.canCancel && (
                  <Link href="/virksomhed/abonnement/opsig" className="inline-flex h-10 items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold text-[#b42318] transition hover:border-[#b42318]/40">{t.account.cancel}</Link>
                )}
              </div>
            </section>
          )}
        </div>

        <div className="flex min-h-0 flex-col gap-4 overflow-y-auto [scrollbar-width:thin]">
          {trialOffered && (
            <section className={`${CARD} px-5 py-[clamp(12px,2vh,20px)]`}>
              <h2 className="text-[16px] font-bold">{format(b.trialTitle, { days: billingRules.b2bTrialDays })}</h2>
              <p className="mt-1 text-[13px] leading-snug text-heading/65">{format(b.trialBody, { users: billingRules.b2bTrialMaxUsers, price: describePrice(monthly).headline, interval: t.intervalPaid.MONTH })}</p>
              <form action={startTrial} className="mt-3 flex items-end gap-2.5">
                <label className="w-48"><span className={label}>{b.cvr}</span>
                  <input name="cvr" inputMode="numeric" pattern="\d{8}" required className={`${input} tabular-nums`} />
                </label>
                <PfSubmit tone="orange">{b.startTrial}</PfSubmit>
              </form>
            </section>
          )}
          {showBuy && (
            <section className={`${CARD} px-5 py-[clamp(12px,2vh,20px)]`}>
              <h2 className="text-[16px] font-bold">{buyTitle}</h2>
              {isOwner && trialing && v.sub?.trialEnd && <p className="mt-1 text-[13px] leading-snug text-heading/65">{format(b.trialActive, { date: formatDate(v.sub.trialEnd), price: describePrice(monthly).headline, interval: t.intervalPaid.MONTH })}</p>}
              {buyForm(!trialOffered)}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BusinessSubscriptionPage(props: PageProps<"/virksomhed/abonnement">) {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<Search>} />
      </Suspense>
    </div>
  );
}
