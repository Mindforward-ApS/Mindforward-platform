import { cookies } from "next/headers";
import { Suspense } from "react";
import { AuthCard, AuthMain } from "@/components/auth/auth-shell";
import { CodeForm } from "@/components/onboarding/forms";
import Link from "next/link";
import { inkLink } from "@/components/ui/family";
import { serverEnv } from "@/lib/env";
import { format } from "@/lib/i18n";
import { openPendingLogin, PENDING_LOGIN_COOKIE } from "@/server/auth/login-code";
import { resendCode, verifyCode } from "./actions";
import { getT } from "@/server/i18n/locale";

// "Log ind" step 2: type the 6-digit code from the mail (Better Auth emailOTP; replaced the magic link 11 Nov 2026).
async function Content() {
  const m = (await getT());
  const t = m.auth;
  const pending = openPendingLogin((await cookies()).get(PENDING_LOGIN_COOKIE)?.value, serverEnv().BETTER_AUTH_SECRET);
  const back = pending?.next ? `/log-ind?next=${encodeURIComponent(pending.next)}` : "/log-ind";
  // Show the address in bold inside the sentence: split the template around {email}.
  const [before, after = ""] = format(t.checkMailBody, { minutes: serverEnv().MAGIC_LINK_EXPIRES_MIN }).split("{email}");
  return (
    <AuthCard
      title={t.checkMailTitle}
      lead={
        <p role="status">
          {before}
          <strong className="font-semibold text-web-ink [overflow-wrap:anywhere]">{pending?.email ?? t.fallbackEmail}</strong>
          {after}
        </p>
      }
      footer={<Link href={back} className={inkLink}>{t.otherEmail}</Link>}
    >
      <CodeForm t={m.onboarding.code} action={verifyCode} resend={resendCode} />
      <p className="text-[0.875rem] text-web-muted">{t.checkMailSpam}</p>
    </AuthCard>
  );
}

export default function CheckMailPage() {
  return (
    <AuthMain>
      <Suspense>
        <Content />
      </Suspense>
    </AuthMain>
  );
}
