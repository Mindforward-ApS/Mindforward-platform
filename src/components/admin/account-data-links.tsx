import { joinWithDomain } from "@/app/(auth)/deltag/[token]/actions";
import { SettingsList, SettingsRow } from "@/components/account/settings";
import { Card } from "@/components/ui/primitives";
import { SubmitButton } from "@/components/ui/submit-button";
import { format } from "@/lib/i18n/client";
import { db } from "@/server/db";
import { findDomainOrgForUser } from "@/server/orgs/invitations";
import { ActionForm } from "./action-form";
import { getT } from "@/server/i18n/locale";

// /konto settings list (plain text rows, Marco 2026-11-30): company overview (admins), subscription, certificates, "Mine data", support, and the
// verified-domain join offer (M7).

export async function AccountDataLinks({ user, isBusinessAdmin, subscription }: { user: { id: string; email: string; emailVerified: boolean }; isBusinessAdmin: boolean; subscription: boolean }) {
  const m = (await getT());
  const t = m.orgAdmin;
  const a = m.account.settings;
  const domainOrg = await findDomainOrgForUser(db(), user);
  return (
    <>
      {domainOrg && (
        <Card title={t.join.button} description={format(t.join.domainOffer, { organization: domainOrg.name })}>
          <ActionForm action={joinWithDomain} testId="domain-offer" className="flex flex-col items-start gap-3">
            <input type="hidden" name="organizationId" value={domainOrg.id} />
            <SubmitButton variant="secondary">{t.join.button}</SubmitButton>
          </ActionForm>
        </Card>
      )}
      {/* Without the subscription row the card is only about data and help (Marco 2026-12-10). */}
      <Card title={subscription ? a.title : m.pages.settings.dataAndHelp} description={subscription ? a.description : m.pages.settings.dataAndHelpHint} padded={false} data-testid="account-data-links">
        <SettingsList label={subscription ? a.title : m.pages.settings.dataAndHelp}>
          {isBusinessAdmin && <SettingsRow id="row-company" href="/virksomhed" label={t.overview.title} hint={a.companyHint} />}
          {/* Employees in a company never see the subscription (Marco 2026-12-10): only admins and personal accounts. */}
          {subscription && <SettingsRow id="row-subscription" href="/konto?fane=abonnement" label={m.billing.account.accountLink} hint={a.subscriptionHint} />}
          <SettingsRow id="row-certificates" href="/certifikater" label={t.certificates.title} hint={a.certificatesHint} />
          <SettingsRow id="row-data" href="/konto/data" label={t.myData.title} hint={a.myDataHint} />
          <SettingsRow id="row-support" href="/konto/support" label={m.support.widget.title} hint={a.supportHint} />
        </SettingsList>
      </Card>
    </>
  );
}
