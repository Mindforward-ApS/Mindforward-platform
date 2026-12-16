import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LegalLinksCard } from "@/components/legal/legal-links-card";
import { SettingsList, SettingsRow } from "@/components/account/settings";
import { PfSubmit } from "@/components/admin/PfSubmit";
import { AccountDataLinks } from "@/components/admin/account-data-links";
import { needsFirstLoginInfo } from "@/server/admin/first-login";
import { Card, Notice } from "@/components/ui/primitives";

import { requireUser } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { Indstillinger } from "@/components/platform/indstillinger/Indstillinger";
import { avatarUrl, PREVIEW_DEMO_EMAIL } from "@/lib/avatar";
import { subscriptionView } from "@/server/billing/view";
import { paymentOverview } from "@/server/billing/payment-overview";
import { billingEnabled, stripeReady } from "@/server/billing/enabled";
import { billingDeps, billingDepsWithoutStripe } from "@/server/billing/deps";
import { billingOverview } from "@/server/billing/overview";
import { loadDisplayPlan } from "@/server/billing/plans";
import { seatUsage } from "@/server/billing/seats";
import type { LicensData } from "@/components/platform/indstillinger/Licenser";
import { chooseOrgDefaultTrack } from "./actions";
import { logger } from "@/server/observability/logger";
import { getPreferences } from "@/server/lessonflow/service";
import { Betaling } from "@/components/platform/indstillinger/Betaling";
import { trainingRemindersEnabled } from "@/server/modules/monthly-queries";
import { switchOrganization } from "./actions";
import { minMaalgruppe } from "@/server/playbook/indhold";
import { Retning } from "@/components/platform/indstillinger/Retning";
import { TeamInvite } from "@/components/platform/indstillinger/TeamInvite";
import { teamInviteView } from "@/server/orgs/team-view";
import { currentTrackKey, orgDefaultTrackKey } from "@/server/platform/tracks";
import { getLocale, getT } from "@/server/i18n/locale";
import { intlTag } from "@/lib/i18n";

async function Content({ searchParams }: { searchParams: Promise<{ fejl?: string; fane?: string; kort?: string }> }) {
  const m = (await getT());
  const t = m.account;
  const ts = m.pages.settings;
  const ctx = await guardPage(() => requireUser(), "/konto");
  const sp = await searchParams;
  const memberships = await db().membership.findMany({
    where: { userId: ctx.user.id, deactivatedAt: null, organization: { deletedAt: null } },
    orderBy: { createdAt: "asc" },
    select: { role: true, organization: { select: { id: true, name: true, type: true } } },
  });
  const active = memberships.find((x) => x.organization.id === ctx.session.activeOrganizationId);
  const owner = active ? { userId: ctx.user.id, organizationId: active.organization.id } : null;
  // Saved card + recent payments (read-only from Stripe); never shown to learners in a company account.
  const canSeePayments = Boolean(active && (active.organization.type !== "BUSINESS" || active.role !== "LEARNER"));
  const billing = billingEnabled();
  const isBusinessAdmin = Boolean(active && active.role !== "LEARNER" && active.organization.type === "BUSINESS");
  // Independent reads in one round trip (speed, 2026-12-16).
  const [firstLogin, job, tracks, currentTrack, extra, reminders, sub, payments, prefs, orgDefaultKey, licenser, team, locale] = await Promise.all([
    // M7: B2B employees see once what their admin can and cannot see (docs/10 § 1.6).
    active ? needsFirstLoginInfo(db(), ctx.user.id, active.organization.id) : false,
    owner ? minMaalgruppe(db(), owner) : null,
    // Only tools that have a course (ChatGPT, Claude, Copilot).
    db().track.findMany({
      where: { isActive: true, key: { in: ["CHATGPT", "CLAUDE", "COPILOT"] } },
      orderBy: { sortOrder: "asc" },
      select: { key: true, displayName: true },
    }),
    owner ? currentTrackKey(db(), owner) : null,
    db().user.findUnique({ where: { id: ctx.user.id }, select: { image: true, createdAt: true, twoFactorEnabled: true } }),
    trainingRemindersEnabled(db(), ctx.user.id),
    billing && canSeePayments && active ? subscriptionView(db(), active.organization.id).catch(() => null) : null,
    billing && canSeePayments && active ? paymentOverview(db(), active.organization.id) : null,
    getPreferences(db(), ctx.user.id),
    isBusinessAdmin && active ? orgDefaultTrackKey(db(), active.organization.id) : null,
    isBusinessAdmin && active ? licenceData(active.organization.id, billing) : undefined,
    // Teams & organisationer: invite, pending invitations and members (Marco 2026-12-16), owners/admins only.
    isBusinessAdmin && active ? teamInviteView(db(), active.organization.id) : null,
    getLocale(),
  ]);
  if (firstLogin) redirect("/konto/data-info");
  const others = memberships.filter((x) => x.organization.id !== active?.organization.id);
  const demo = ctx.user.email === PREVIEW_DEMO_EMAIL;
  const orgDefault = isBusinessAdmin && active ? { current: orgDefaultKey } : undefined;
  const photo = avatarUrl({ id: ctx.user.id, image: extra?.image, email: ctx.user.email });

  return (
    <>
      {sp.fejl === "adgang" && <Notice tone="error">{m.business.errors.notAllowed}</Notice>}
      {/* Platform look (Marco 2026-11-30): a menu of sections on the left; "Konto" is the default. */}
      <Indstillinger
        job={job ? { stilling: job.stillingNavn, branche: job.brancheNavn } : undefined}
        admin={{ company: isBusinessAdmin }}
        subscription={canSeePayments}
        name={demo && ctx.user.name === "Marco Demo" ? "Marco Nielsen" : ctx.user.name || ctx.user.email}
        email={ctx.user.email}
        photo={photo}
        twoFactor={Boolean(extra?.twoFactorEnabled)}
        licenser={licenser}
        initials={((ctx.user.name?.trim() || ctx.user.email).split(/[\s._@-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("") || "?").toUpperCase()}
        memberSince={(extra?.createdAt ?? new Date()).toLocaleDateString(intlTag(locale), { month: "short", year: "numeric" })}
        prefs={{ learnFormat: prefs.learnFormat, readDepth: prefs.readDepth }}
        initialDark={(await cookies()).get("mf-theme")?.value === "dark"}
        reminders={reminders}
        // Real data only (Marco 2026-12-16): no example plan or cards. While billing is off, a short note instead.
        abonnement={!billing ? { free: true } : sub ? { planName: sub.planName, statusName: sub.statusName, endDate: sub.endDate, business: sub.org.type === "BUSINESS" } : null}
        start={sp.fane}
        sektioner={{
          betaling: canSeePayments && billing && !licenser ? <Betaling notice={sp.kort === "tilfoejet" ? "tilfoejet" : sp.fejl === "kort" ? "fejl" : null} data={payments} photo={photo} manageHref="/konto/abonnement" /> : null,
          organisation: (
          <div className="flex flex-col gap-3">
          {/* Platform look (Marco 2026-12-11): one white card, grey labels, buttons in the button family. */}
          <section className="flex flex-col rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white text-heading">
            <div className="px-5 pt-5">
              <h2 className="text-[16px] font-bold">{t.organization.title}</h2>
              <p className="mt-0.5 text-[13px] text-heading/60">{t.organization.description}</p>
            </div>
            <div className="px-5 py-4">
              {active ? (
                <dl data-testid="active-org" className="grid grid-cols-[160px_1fr] gap-y-3 text-[14px]">
                  <dt className="text-heading/60">{t.activeOrg}</dt>
                  <dd className="flex flex-wrap items-center gap-2"><span className="font-semibold">{active.organization.name}</span><span className="rounded-[6px] bg-[#141416]/[0.06] px-2 py-0.5 text-[12px] font-semibold text-heading/70">{t.orgType[active.organization.type]}</span></dd>
                  <dt className="text-heading/60">{t.role}</dt>
                  <dd data-testid="active-role" className="font-semibold">{t.roles[active.role]}</dd>
                </dl>
              ) : (
                <p className="text-[13.5px] text-heading/60">{t.organization.none}</p>
              )}
            </div>
            {others.length > 0 && (
              <div className="border-t border-[#141416]/[0.06] px-5 py-4">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-heading/45">{t.organization.otherTitle}</p>
                <ul className="mt-2 flex flex-col">
                  {others.map((x) => (
                    <li key={x.organization.id} className="flex items-center justify-between gap-3 border-t border-[#141416]/[0.06] py-2.5 first:border-0">
                      <span className="min-w-0 leading-tight"><b className="block truncate text-[14px] font-semibold">{x.organization.name}</b><span className="text-[12.5px] text-heading/55">{t.orgType[x.organization.type]} · {t.roles[x.role]}</span></span>
                      <form action={switchOrganization}>
                        <input type="hidden" name="organizationId" value={x.organization.id} />
                        <PfSubmit tone="white">{t.switchOrg} {x.organization.name}</PfSubmit>
                      </form>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-auto flex flex-wrap justify-end gap-2.5 border-t border-[#141416]/[0.06] px-5 py-4">
              {isBusinessAdmin && <Link href="/virksomhed" className="inline-flex h-10 items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">{ts.adminDashboard}</Link>}
              <Link href="/virksomhed/opret" data-ink className="inline-flex h-10 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white" style={{ background: "var(--pf-201613)" }}>+ {t.createBusiness}</Link>
            </div>
          </section>
          {/* Standardforløb for nye medarbejdere (Marco 2026-12-16: under Teams & organisationer, owners/admins only). */}
          {orgDefault && (
            <form action={chooseOrgDefaultTrack} data-testid="retning-standard" data-tour="standardforloeb" className="flex flex-wrap items-center gap-3 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-5 py-4 text-heading">
              <div className="min-w-0 flex-1">
                <label htmlFor="retning-standard" className="block text-[16px] font-bold">{m.pages.track.orgTitle}</label>
                <p className="mt-0.5 text-[13px] text-heading/60">{m.pages.track.orgLead}</p>
              </div>
              <select id="retning-standard" name="track" defaultValue={orgDefault.current ?? ""} className="h-10 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-2.5 text-[13.5px] font-semibold">
                <option value="">{m.pages.track.orgNone}</option>
                {tracks.map((x) => <option key={x.key} value={x.key}>{x.displayName}</option>)}
              </select>
              <button type="submit" className="inline-flex h-10 items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">{m.pages.track.orgSave}</button>
            </form>
          )}
          {team && <TeamInvite view={team} billing={billing} />}
          </div>
          ),
          traening: (
          <Card title={t.training.title} description={t.training.description} padded={false}>
            <SettingsList label={t.training.title}>
              <SettingsRow id="row-modules" href="/forloeb" label={ts.training.courses} hint={ts.training.coursesHint} />
              <SettingsRow id="row-a11y" href="/konto/tilgaengelighed" label={ts.training.accessibility} hint={ts.training.accessibilityHint} />
            </SettingsList>
            {active && <Retning tracks={tracks} current={currentTrack} />}
          </Card>
          ),
          data: <AccountDataLinks user={ctx.user} isBusinessAdmin={isBusinessAdmin} subscription={canSeePayments && billing} />,
          juridisk: <LegalLinksCard />,
        }}
      />
    </>
  );
}

/** Indstillinger › Abonnement for company owners/admins: real data only. Billing off → status + licence count. */
async function licenceData(organizationId: string, billing: boolean): Promise<LicensData> {
  const base = (used: number, limit: number, mode: LicensData["mode"]): LicensData => ({
    mode, status: "NONE", planKey: null, cancelAtPeriodEnd: false, trialEnd: null, periodStart: null, periodEnd: null, unitAmountOre: 0,
    seats: { used, limit, quantity: null }, nextInvoice: null, paymentMethod: null, invoices: [], billing: { cvr: null, email: null, hasCustomer: false },
    prices: { monthlyOre: 0, annualOre: 0 },
  });
  const usage = async () => {
    const [used, org] = await Promise.all([seatUsage(db(), organizationId), db().organization.findUniqueOrThrow({ where: { id: organizationId }, select: { seatLimit: true } })]);
    return { used, limit: org.seatLimit };
  };
  if (!billing) { const u = await usage(); return base(u.used, u.limit, "free"); }
  try {
    const ready = stripeReady();
    const deps = ready ? billingDeps() : billingDepsWithoutStripe();
    const [o, monthly, annual] = await Promise.all([billingOverview(deps, organizationId), loadDisplayPlan(db(), "B2B_MONTHLY"), loadDisplayPlan(db(), "B2B_ANNUAL")]);
    const iso = (d: Date | null) => (d ? d.toISOString() : null);
    return {
      mode: ready ? "live" : "readonly",
      status: o.status,
      planKey: o.planKey,
      cancelAtPeriodEnd: o.cancelAtPeriodEnd,
      trialEnd: iso(o.trialEnd),
      periodStart: iso(o.periodStart),
      periodEnd: iso(o.periodEnd),
      unitAmountOre: o.unitAmountOre,
      seats: o.seats,
      nextInvoice: o.nextInvoice ? { ...o.nextInvoice, date: o.nextInvoice.date.toISOString() } : null,
      paymentMethod: o.paymentMethod,
      invoices: o.invoices.map((i) => ({ id: i.id, number: i.number, date: i.date.toISOString(), totalOre: i.totalOre, status: i.status, url: i.url })),
      billing: o.billing,
      prices: { monthlyOre: monthly.unitAmountOre, annualOre: annual.unitAmountOre },
    };
  } catch (err) {
    logger.warn("billing.licence_view_failed", { err });
    const u = await usage();
    return base(u.used, u.limit, "readonly");
  }
}

export default function AccountPage(props: PageProps<"/konto">) {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ fejl?: string; fane?: string; kort?: string }>} />
      </Suspense>
    </div>
  );
}
