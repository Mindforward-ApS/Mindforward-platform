import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCard, AuthMain } from "@/components/auth/auth-shell";
import { TwoFactorLoginForm } from "@/components/auth/two-factor-login-form";
import { safeNextPath } from "@/lib/safe-next";
import { getAuthContext, getPendingTwoFactor } from "@/server/auth/authz";
import { getT } from "@/server/i18n/locale";
import { cancelTwoFactorLogin, verifyTwoFactorLogin } from "./actions";

// "Log ind" step 2 when two-factor is on (Indstillinger › Sikkerhed): the 6-digit code from the authenticator app, or
// a one-time backup code.
async function Content({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNextPath((await searchParams).next) ?? null;
  if (!(await getPendingTwoFactor())) redirect((await getAuthContext()) ? (next ?? "/hjem") : "/log-ind");
  const t = (await getT()).auth;
  return (
    <AuthCard
      title={t.twoFactorTitle}
      lead={<p>{t.twoFactorLead}</p>}
      footer={
        <form action={cancelTwoFactorLogin}>
          <button type="submit" className="font-semibold text-web-ink underline-offset-4 hover:underline">{t.twoFactorCancel}</button>
        </form>
      }
    >
      <TwoFactorLoginForm action={verifyTwoFactorLogin} next={next} label={t.twoFactorLabel} submit={t.twoFactorSubmit} hint={t.twoFactorBackup} />
    </AuthCard>
  );
}

export default function TwoFactorLoginPage(props: PageProps<"/log-ind/to-faktor">) {
  return (
    <AuthMain>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ next?: string }>} />
      </Suspense>
    </AuthMain>
  );
}
