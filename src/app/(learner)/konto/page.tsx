import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LegalLinksCard } from "@/components/legal/legal-links-card";
import { SettingsItem, SettingsList, SettingsRow } from "@/components/account/settings";
import { AccountDataLinks } from "@/components/admin/account-data-links";
import { needsFirstLoginInfo } from "@/server/admin/first-login";
import { Badge, ButtonLink, Card, DescriptionList, Notice } from "@/components/ui/primitives";
import { SubmitButton } from "@/components/ui/submit-button";
import { getMessages } from "@/lib/i18n";
import { requireUser } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { Indstillinger } from "@/components/platform/indstillinger/Indstillinger";
import { avatarUrl, PREVIEW_DEMO_EMAIL } from "@/lib/avatar";
import { subscriptionView } from "@/server/billing/view";
import { paymentOverview } from "@/server/billing/payment-overview";
import { Betaling } from "@/components/platform/indstillinger/Betaling";
import { trainingRemindersEnabled } from "@/server/modules/monthly-queries";
import { switchOrganization } from "./actions";
import { Retning } from "@/components/platform/indstillinger/Retning";
import { currentTrackKey } from "@/server/platform/tracks";

async function Content({ searchParams }: { searchParams: Promise<{ fejl?: string; fane?: string }> }) {
  const m = getMessages();
  const t = m.account;
  const ctx = await guardPage(() => requireUser(), "/konto");
  const sp = await searchParams;
  const memberships = await db().membership.findMany({
    where: { userId: ctx.user.id, deactivatedAt: null, organization: { deletedAt: null } },
    orderBy: { createdAt: "asc" },
    select: { role: true, organization: { select: { id: true, name: true, type: true } } },
  });
  const active = memberships.find((x) => x.organization.id === ctx.session.activeOrganizationId);
  // M7: B2B employees see once what their admin can and cannot see (docs/10 § 1.6).
  if (active && (await needsFirstLoginInfo(db(), ctx.user.id, active.organization.id))) redirect("/konto/data-info");
  const tracks = await db().track.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    select: { key: true, displayName: true },
  });
  const currentTrack = active ? await currentTrackKey(db(), { userId: ctx.user.id, organizationId: active.organization.id }) : null;
  const others = memberships.filter((x) => x.organization.id !== active?.organization.id);
  // Saved card + recent payments (read-only from Stripe); never shown to learners in a company account.
  const canSeePayments = Boolean(active && (active.organization.type !== "BUSINESS" || active.role !== "LEARNER"));
  const [extra, reminders, sub, payments] = await Promise.all([
    db().user.findUnique({ where: { id: ctx.user.id }, select: { image: true, createdAt: true, twoFactorEnabled: true } }),
    trainingRemindersEnabled(db(), ctx.user.id),
    canSeePayments && active ? subscriptionView(db(), active.organization.id).catch(() => null) : null,
    canSeePayments && active ? paymentOverview(db(), active.organization.id) : null,
  ]);
  const demo = ctx.user.email === PREVIEW_DEMO_EMAIL;
  const isBusinessAdmin = Boolean(active && active.role !== "LEARNER" && active.organization.type === "BUSINESS");

  return (
    <>
      {sp.fejl === "adgang" && <Notice tone="error">{m.business.errors.notAllowed}</Notice>}
      {/* Platform look (Marco 2026-11-30): a menu of sections on the left; "Konto" is the default. */}
      <Indstillinger
        admin={{ company: isBusinessAdmin }}
        subscription={canSeePayments}
        name={demo && ctx.user.name === "Marco Demo" ? "Marco Nielsen" : ctx.user.name || ctx.user.email}
        email={ctx.user.email}
        photo={avatarUrl({ image: extra?.image, email: ctx.user.email })}
        initials={((ctx.user.name?.trim() || ctx.user.email).split(/[\s._@-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("") || "?").toUpperCase()}
        memberSince={(extra?.createdAt ?? new Date()).toLocaleDateString("da-DK", { month: "short", year: "numeric" })}
        twoFactor={Boolean(extra?.twoFactorEnabled)}
        reminders={reminders}
        abonnement={sub && (sub.live || process.env.PREVIEW_AUTO_LOGIN !== "1"
          ? { planName: sub.planName, statusName: sub.statusName, endDate: sub.endDate, business: sub.org.type === "BUSINESS" }
          // Preview without a real subscription: example values, marked Eksempeldata like the payment cards (Marco 2026-12-01).
          : { planName: "Pro", statusName: "Aktiv", endDate: "Alle funktioner", business: sub.org.type === "BUSINESS", demo: true })}
        start={sp.fane}
        sektioner={{
          betaling: canSeePayments ? <Betaling data={payments} photo={avatarUrl({ image: extra?.image, email: ctx.user.email })} manageHref={active?.organization.type === "BUSINESS" ? "/virksomhed/abonnement" : "/konto/abonnement"} /> : null,
          organisation: (
          <Card
            title={t.organization.title}
            description={t.organization.description}
            padded={false}
            footer={
              <>
                {isBusinessAdmin && (
                  <ButtonLink href="/hold" variant="ghost" icon="users">
                    {t.members}
                  </ButtonLink>
                )}
                <ButtonLink href="/virksomhed/opret" variant="secondary" icon="plus">
                  {t.createBusiness}
                </ButtonLink>
              </>
            }
          >
            <div className="p-6">
              {active ? (
                <div data-testid="active-org">
                  <DescriptionList
                    items={[
                      [
                        t.activeOrg,
                        <span key="org" className="flex flex-wrap items-center gap-2">
                          <span className="font-medium">{active.organization.name}</span>
                          <Badge>{t.orgType[active.organization.type]}</Badge>
                        </span>,
                      ],
                      [
                        t.role,
                        <span key="role" data-testid="active-role">
                          {t.roles[active.role]}
                        </span>,
                      ],
                    ]}
                  />
                </div>
              ) : (
                <p className="text-body-sm text-ink-muted">{t.organization.none}</p>
              )}
            </div>
            {others.length > 0 && (
              <div className="border-t border-line">
                <p className="px-6 pt-4 text-overline text-ink-muted uppercase">{t.organization.otherTitle}</p>
                <div className="divide-y divide-line">
                  {others.map((x) => (
                    <SettingsItem
                      key={x.organization.id}
                      title={x.organization.name}
                      description={`${t.orgType[x.organization.type]} · ${t.roles[x.role]}`}
                    >
                      <form action={switchOrganization}>
                        <input type="hidden" name="organizationId" value={x.organization.id} />
                        <SubmitButton variant="secondary">
                          {t.switchOrg} {x.organization.name}
                        </SubmitButton>
                      </form>
                    </SettingsItem>
                  ))}
                </div>
              </div>
            )}
          </Card>
          ),
          traening: (
          <Card title={t.training.title} description={t.training.description} padded={false}>
            <SettingsList label={t.training.title}>
              <SettingsRow id="row-modules" href="/forloeb" label="Se kurser" hint="Dine kurser og lektioner" />
              <SettingsRow id="row-a11y" href="/konto/tilgaengelighed" label="Tilgængelighed" hint="Større tekst, høj kontrast, ordblindevenlig og rolig tilstand" />
            </SettingsList>
            {active && <Retning tracks={tracks} current={currentTrack} />}
          </Card>
          ),
          data: <AccountDataLinks user={ctx.user} isBusinessAdmin={isBusinessAdmin} subscription={canSeePayments} />,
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
        <Content searchParams={props.searchParams as Promise<{ fejl?: string; fane?: string }>} />
      </Suspense>
    </div>
  );
}
