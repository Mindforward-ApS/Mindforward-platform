import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";

import { requireUser } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { createBusiness } from "./actions";
import { getT } from "@/server/i18n/locale";

// Opret virksomhed in the platform look (Marco 2026-12-11): one card with the name and an orange create button.
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

async function Content({ searchParams }: { searchParams: Promise<{ fejl?: string }> }) {
  await guardPage(() => requireUser(), "/virksomhed/opret");
  const m = (await getT());
  const t = m.business;
  const sp = await searchParams;
  return (
    <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading">
      <Link href="/konto?fane=teams" className="inline-flex w-fit items-center gap-1.5 text-[13.5px] font-semibold text-heading/70 hover:text-heading"><ArrowLeftIcon size={14} weight="bold" />{m.pages.common.backToSettings}</Link>
      <div>
        <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{t.createTitle}</h1>
        <p className="mt-1 max-w-[60ch] text-[14px] text-heading/65">{m.orgAdmin.business.createLead}</p>
      </div>
      <section className="max-w-[520px] rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-5">
        <form action={createBusiness} className="flex flex-col gap-4">
          {sp.fejl && <p role="alert" className="rounded-[8px] border border-[#EC333B]/30 px-3 py-2 text-[13.5px] text-[#b42318]">{m.auth.errors.generic}</p>}
          <label>
            <span className="mb-1 block text-[13px] font-semibold">{t.nameLabel}</span>
            <input name="name" autoComplete="off" required minLength={2} maxLength={120} className="h-10 w-full rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[14px] outline-none focus:border-[#141416]/40" />
          </label>
          <button type="submit" className="inline-flex h-10 items-center justify-center rounded-[8px] px-4 text-[14px] font-semibold text-pf-white" style={{ background: ORANGE }}>{t.create}</button>
        </form>
        <p className="mt-4 border-t border-[#141416]/[0.06] pt-3 text-[13px] text-heading/60">{m.orgAdmin.business.createNext}</p>
      </section>
    </div>
  );
}

export default function CreateBusinessPage(props: PageProps<"/virksomhed/opret">) {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ fejl?: string }>} />
      </Suspense>
    </div>
  );
}
