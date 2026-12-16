import { connection } from "next/server";
import { Suspense } from "react";
import { ActionForm } from "@/components/admin/action-form";
import { AuthCard, AuthMain } from "@/components/auth/auth-shell";
import Link from "next/link";
import { darkButton } from "@/components/ui/family";
import { DarkSubmit } from "@/components/ui/family-buttons";
import { Icon } from "@/components/ui/icons";
import { Notice } from "@/components/ui/primitives";
import { format } from "@/lib/i18n";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { findOrgByJoinToken } from "@/server/orgs/invitations";
import { joinWithLink } from "./actions";
import { getT } from "@/server/i18n/locale";

// Invitation link (docs/01 § 4.2.3). The token is unguessable; the page shows only the organization's name.

async function Content({ params }: { params: Promise<{ token: string }> }) {
  // Per request, never prerendered (prod log 16/12): the token lookup and the session open a database
  // connection, and Neon's driver draws random bytes for it, which Next refuses while prerendering.
  await connection();
  const { token } = await params;
  const brand = (await getT()).brand;
  const t = (await getT()).orgAdmin.join;
  const [org, ctx] = await Promise.all([findOrgByJoinToken(db(), token), getAuthContext()]);
  if (!org) {
    return (
      <AuthCard eyebrow={(await getT()).invitation.overline} title={brand}>
        <Notice tone="error">{t.invalid}</Notice>
      </AuthCard>
    );
  }
  return (
    <AuthCard eyebrow={brand} title={format(t.title, { organization: org.name })} lead={format(t.body, { organization: org.name })}>
      {ctx ? (
        <ActionForm action={joinWithLink}>
          <input type="hidden" name="token" value={token} />
          <DarkSubmit className="w-full">{t.button}</DarkSubmit>
        </ActionForm>
      ) : (
        <Link href={`/log-ind?next=${encodeURIComponent(`/deltag/${token}`)}`} className={darkButton("auth", "w-full")}>
          {t.login}
          <Icon name="arrowRight" />
        </Link>
      )}
    </AuthCard>
  );
}

export default function JoinPage(props: PageProps<"/deltag/[token]">) {
  return (
    <AuthMain>
      <Suspense>
        <Content params={props.params} />
      </Suspense>
    </AuthMain>
  );
}
