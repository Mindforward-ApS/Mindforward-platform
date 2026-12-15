import { Suspense } from "react";
import { AuthCard, AuthMain } from "@/components/auth/auth-shell";
import { DarkSubmit } from "@/components/ui/family-buttons";
import { Notice } from "@/components/ui/primitives";
import { format } from "@/lib/i18n";
import { serverEnv } from "@/lib/env";
import { verifyUnsubscribeToken } from "@/server/email/consent";
import { unsubscribe } from "./actions";
import { getT } from "@/server/i18n/locale";

// /afmeld?t=<HMAC token>: one button "Afmeld". GET shows the address only; the POST withdraws (WITHDRAWN + suppression).
// Cream split screen like log ind (Marco 2026-12-12).

async function Content({ searchParams }: { searchParams: Promise<{ t?: string; status?: string }> }) {
  const t = (await getT()).placement.unsubscribe;
  const sp = await searchParams;
  if (sp.status === "afmeldt") return <Notice tone="success">{t.done}</Notice>;
  if (sp.status === "fejl") return <Notice tone="error">{t.unavailable}</Notice>;
  const secret = serverEnv().UNSUBSCRIBE_TOKEN_SECRET;
  if (!secret) return <Notice tone="error">{t.unavailable}</Notice>;
  const email = sp.t ? verifyUnsubscribeToken(sp.t, secret) : null;
  if (sp.status === "ugyldig" || !email) return <Notice tone="error">{t.invalid}</Notice>;
  return (
    <div className="flex flex-col gap-[clamp(14px,3vh,28px)]">
      <p className="text-[clamp(1rem,2.2vh,1.1875rem)] leading-relaxed text-web-body [overflow-wrap:anywhere]">{format(t.body, { email })}</p>
      <form action={unsubscribe}>
        <input type="hidden" name="t" value={sp.t} />
        <DarkSubmit className="w-full">{t.button}</DarkSubmit>
      </form>
    </div>
  );
}

export default async function UnsubscribePage(props: PageProps<"/afmeld">) {
  return (
    <AuthMain>
      <AuthCard title={(await getT()).placement.unsubscribe.title}>
        <Suspense>
          <Content searchParams={props.searchParams as Promise<{ t?: string; status?: string }>} />
        </Suspense>
      </AuthCard>
    </AuthMain>
  );
}
