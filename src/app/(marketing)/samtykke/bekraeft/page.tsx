import { Suspense } from "react";
import { AuthCard, AuthMain } from "@/components/auth/auth-shell";
import { DarkSubmit } from "@/components/ui/family-buttons";
import { Notice } from "@/components/ui/primitives";

import { db } from "@/server/db";
import { confirmationState } from "@/server/email/consent";
import { confirmConsent } from "./actions";
import { getT } from "@/server/i18n/locale";

// Double opt-in landing (docs/09 § 2). GET only shows state; consent turns CONFIRMED on the button click (POST),
// so link scanners in mail clients cannot confirm on the user's behalf. Cream split screen like log ind (2026-12-12).

const MESSAGE = { bekraeftet: "confirmed", udloebet: "expired", afmeldt: "withdrawn", ugyldig: "invalid" } as const;

async function Content({ searchParams }: { searchParams: Promise<{ t?: string; status?: string }> }) {
  const t = (await getT()).placement.confirm;
  const sp = await searchParams;
  if (sp.status && sp.status in MESSAGE) {
    const key = MESSAGE[sp.status as keyof typeof MESSAGE];
    return <Notice tone={key === "confirmed" ? "success" : "error"}>{t[key]}</Notice>;
  }
  const state = sp.t ? await confirmationState(db(), sp.t) : "INVALID";
  if (state === "CONFIRMED") return <Notice tone="success">{t.confirmed}</Notice>;
  if (state !== "VALID") return <Notice tone="error">{t[state === "EXPIRED" ? "expired" : state === "WITHDRAWN" ? "withdrawn" : "invalid"]}</Notice>;
  return (
    <div className="flex flex-col gap-[clamp(14px,3vh,28px)]">
      <p className="text-[clamp(1rem,2.2vh,1.1875rem)] leading-relaxed text-web-body">{t.body}</p>
      <form action={confirmConsent}>
        <input type="hidden" name="t" value={sp.t} />
        <DarkSubmit className="w-full">{t.button}</DarkSubmit>
      </form>
    </div>
  );
}

export default async function ConfirmConsentPage(props: PageProps<"/samtykke/bekraeft">) {
  return (
    <AuthMain>
      <AuthCard title={(await getT()).placement.confirm.title}>
        <Suspense>
          <Content searchParams={props.searchParams as Promise<{ t?: string; status?: string }>} />
        </Suspense>
      </AuthCard>
    </AuthMain>
  );
}
