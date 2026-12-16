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
import { billingEnabled } from "@/server/billing/enabled";
import { getPreferences } from "@/server/lessonflow/service";
import { Betaling } from "@/components/platform/indstillinger/Betaling";
import { trainingRemindersEnabled } from "@/server/modules/monthly-queries";
import { switchOrganization } from "./actions";
import { minMaalgruppe } from "@/server/playbook/indhold";
import { Retning } from "@/components/platform/indstillinger/Retning";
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
  const job = active ? await minMaalgruppe(db(), { userId: ctx.user.id, organizationId: active.organization.id }) : null;
  // M7: B2B employees see once what their admin can and cannot see (docs/10 § 1.6).
  if (active && (await needsFirstLoginInfo(db(), ctx.user.id, active.organization.id))) redirect("/konto/data-info");
  // Only tools that have a course (ChatGPT, Claude, Copilot).
  const tracks = await db().track.findMany({
    where: { isActive: true, key: { in: ["CHATGPT", "CLAUDE", "COPILOT"] } },
    orderBy: { sortOrder: "asc" },
    select: { key: true, displayName: true },
  });
  const currentTrack = active ? await currentTrackKey(db(), { userId: ctx.user.id, organizationId: active.organization.id }) : null;
  const others = memberships.filter((x) => x.organization.id !== active?.organization.id);
  // Saved card + recent payments (read-only from Stripe); never shown to learners in a company account.
  const canSeePayments = Boolean(active && (active.organization.type !== "BUSINESS" || active.role !== "LEARNER"));
  const billing = billingEnabled();
  const [extra, reminders, sub, payments, prefs] = await Promise.all([
    db().user.findUnique({ where: { id: ctx.user.id }, select: { image: true, createdAt: true } }),
    trainingRemindersEnabled(db(), ctx.user.id),
    billing && canSeePayments && active ? subscriptionView(db(), active.organization.id).catch(() => null) : null,
    billing && canSeePayments && active ? paymentOverview(db(), active.organization.id) : null,
    getPreferences(db(), ctx.user.id),
  ]);
  const demo = ctx.user.email === PREVIEW_DEMO_EMAIL;
  const isBusinessAdmin = Boolean(active && active.role !== "LEARNER" && active.organization.type === "BUSINESS");
  const orgDefault = isBusinessAdmin && active ? { current: await orgDefaultTrackKey(db(), active.organization.id) } : undefined;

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
        photo={avatarUrl({ image: extra?.image, email: ctx.user.email })}
        initials={((ctx.user.name?.trim() || ctx.user.email).split(/[\s._@-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("") || "?").toUpperCase()}
        memberSince={(extra?.createdAt ?? new Date()).toLocaleDateString(intlTag(await getLocale()), { month: "short", year: "numeric" })}
        prefs={{ learnFormat: prefs.learnFormat, readDepth: prefs.readDepth }}
        initialDark={(await cookies()).get("mf-theme")?.value === "dark"}
        reminders={reminders}
        // Real data only (Marco 2026-12-16): no example plan or cards. While billing is off, a short note instead.
        abonnement={!billing ? { free: true } : sub ? { planName: sub.planName, statusName: sub.statusName, endDate: sub.endDate, business: sub.org.type === "BUSINESS" } : null}
        start={sp.fane}
        sektioner={{
          betaling: canSeePayments && billing ? <Betaling notice={sp.kort === "tilfoejet" ? "tilfoejet" : sp.fejl === "kort" ? "fejl" : null} data={payments} photo={avatarUrl({ image: extra?.image, email: ctx.user.email })} manageHref={active?.organization.type === "BUSINESS" ? "/virksomhed/abonnement" : "/konto/abonnement"} /> : null,
          organisation: (
          // Platform look (Marco 2026-12-11): one white card, grey labels, buttons in the button family.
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
              <Link href="/virksomhed/opret" className="inline-flex h-10 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white" style={{ background: "var(--pf-201613)" }}>+ {t.createBusiness}</Link>
            </div>
          </section>
          ),
          traening: (
          <Card title={t.training.title} description={t.training.description} padded={false}>
            <SettingsList label={t.training.title}>
              <SettingsRow id="row-modules" href="/forloeb" label={ts.training.courses} hint={ts.training.coursesHint} />
              <SettingsRow id="row-a11y" href="/konto/tilgaengelighed" label={ts.training.accessibility} hint={ts.training.accessibilityHint} />
            </SettingsList>
            {active && <Retning tracks={tracks} current={currentTrack} orgDefault={orgDefault} />}
          </Card>
          ),
          data: <AccountDataLinks user={ctx.user} isBusinessAdmin={isBusinessAdmin} subscription={canSeePayments && billing} />,
          juridisk: <LegalLinksCard />,
        }}
      />
    </>
  );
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
