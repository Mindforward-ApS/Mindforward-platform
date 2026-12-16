import { connection } from "next/server";
import { Suspense } from "react";
import { AuthCard, AuthMain } from "@/components/auth/auth-shell";
import Link from "next/link";
import { darkButton } from "@/components/ui/family";
import { DarkSubmit, LightSubmit } from "@/components/ui/family-buttons";
import { Icon } from "@/components/ui/icons";
import { Notice } from "@/components/ui/primitives";
import { format } from "@/lib/i18n";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { acceptInvitation, rejectInvitation } from "./actions";
import { getT } from "@/server/i18n/locale";

// The invitation id is an unguessable token from Better Auth; the page shows only org and inviter name.
async function Content({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ fejl?: string }> }) {
  // Per request, never prerendered (prod log 16/12): the token lookup and the session open a database
  // connection, and Neon's driver draws random bytes for it, which Next refuses while prerendering.
  await connection();
  const t = (await getT()).invitation;
  const brand = (await getT()).brand;
  const [{ id }, sp, ctx] = await Promise.all([params, searchParams, getAuthContext()]);
  const invitation = await db().invitation.findUnique({
    where: { id },
    select: { id: true, email: true, status: true, expiresAt: true, organization: { select: { name: true } }, inviter: { select: { name: true } } },
  });
  const valid = invitation && invitation.status === "pending" && invitation.expiresAt > new Date();
  if (!valid) {
    return (
      <AuthCard eyebrow={t.overline} title={brand}>
        <Notice tone="error">{t.expired}</Notice>
      </AuthCard>
    );
  }

  const card = (children: React.ReactNode) => (
    <AuthCard eyebrow={brand} title={format(t.title, { organization: invitation.organization.name })} lead={format(t.invitedBy, { inviter: invitation.inviter.name })}>
      {children}
    </AuthCard>
  );

  if (!ctx) {
    return card(
      <Link href={`/log-ind?next=${encodeURIComponent(`/invitation/${id}`)}`} className={darkButton("auth", "w-full")}>
        {t.loginToAccept}
        <Icon name="arrowRight" />
      </Link>,
    );
  }

  const wrongEmail = ctx.user.email.toLowerCase() !== invitation.email.toLowerCase();
  return card(
    <>
      {(wrongEmail || sp.fejl) && <Notice tone="error">{wrongEmail ? t.wrongEmail : t.expired}</Notice>}
      {!wrongEmail && (
        <div className="flex flex-col gap-3">
          <form action={acceptInvitation}>
            <input type="hidden" name="invitationId" value={id} />
            <DarkSubmit className="w-full">{t.accept}</DarkSubmit>
          </form>
          <form action={rejectInvitation}>
            <input type="hidden" name="invitationId" value={id} />
            <LightSubmit className="w-full">{t.reject}</LightSubmit>
          </form>
        </div>
      )}
    </>,
  );
}

export default function InvitationPage(props: PageProps<"/invitation/[id]">) {
  return (
    <AuthMain>
      <Suspense>
        <Content params={props.params} searchParams={props.searchParams as Promise<{ fejl?: string }>} />
      </Suspense>
    </AuthMain>
  );
}
