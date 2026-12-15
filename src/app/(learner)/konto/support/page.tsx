import Link from "next/link";
import { Suspense } from "react";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { SupportWidget } from "@/components/support/support-widget";

import { requireUser } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getT } from "@/server/i18n/locale";

// In-app support (docs/08 § 1): logged in only. Platform look (Marco 2026-12-11): the chat fills a card and scrolls
// inside it, so the page never does; a row to the help center below.

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";

async function Content() {
  await guardPage(() => requireUser(), "/konto/support");
  const t = (await getT()).support;
  return (
    <>
      <div className={`${CARD} flex min-h-[320px] flex-1 flex-col overflow-hidden`}>
        <SupportWidget t={t.widget} variant="floating" />
      </div>
      <Link href="/hjaelp" data-testid="row-help" className={`${CARD} flex shrink-0 items-center gap-3 px-5 py-3.5 transition hover:border-[#141416]/30`}>
        <span className="min-w-0 flex-1 leading-tight">
          <b className="block text-[14.5px] font-semibold">{t.widget.helpCenterLink}</b>
          <span className="text-[12.5px] text-heading/60">{t.widget.helpCenterBody}</span>
        </span>
        <CaretRightIcon size={16} weight="bold" className="shrink-0 text-heading/50" />
      </Link>
    </>
  );
}

export default async function SupportPage() {
  const t = (await getT()).support.widget;
  return (
    <div data-pf-cream>
      <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
        <div>
          <Link href="/konto?fane=privatliv" className="text-[13.5px] font-semibold hover:underline">← {(await getT()).pages.common.backToSettings}</Link>
          <h1 className="mt-2 text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{t.title}</h1>
          <p className="mt-1 text-[14px] text-heading/65">{t.pageLead}</p>
        </div>
        <Suspense>
          <Content />
        </Suspense>
      </div>
    </div>
  );
}
