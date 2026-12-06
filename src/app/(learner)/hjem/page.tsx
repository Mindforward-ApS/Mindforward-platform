import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { LAB_KURSER } from "@/components/platform/kurser/lab-kurser";
import { MiwaKort } from "@/components/platform/oversigt/MiwaKort";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Dashboard" };

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const OUTLINE = "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-[#FF7A2F] px-5 text-[13.5px] font-semibold text-[#d9541e] transition hover:bg-[#fff1e6]";

// Dashboard (Marco 2026-12-02 reference; 2026-12-06: no greeting, the Fortsæt lektion card replaced by the Miwa chat
// card): Miwa chat card, then Mine kurser and I dag side by side. Course data = the example courses on Kurser; "Fra din leder" is example content.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/hjem");

  const current = LAB_KURSER.find((k) => k.done > 0 && k.done < k.total) ?? LAB_KURSER[0];
  const mine = LAB_KURSER.slice(0, 3);

  // Never scrolls (Marco): the page fills the window; the hero takes what is left and shrinks on short screens.
  return (
    <div data-pf-cream className="flex flex-col gap-[clamp(10px,2.2vh,20px)] pt-4 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      {/* Miwa chat card in the left half, where the "Fortsæt lektion" card was (Marco 2026-12-06). */}
      <div className="grid min-h-[140px] flex-1 gap-5 lg:max-h-[250px] lg:grid-cols-[1.75fr_1fr]">
        <div data-tour="miwa-kort" className="min-h-[200px]"><MiwaKort /></div>
      </div>

      <div className="grid shrink-0 gap-5 lg:grid-cols-[1.75fr_1fr]">
        {/* Mine kurser: three bordered cards side by side, picture on top (Marco 2026-12-06). */}
        <section data-tour="mine-kurser" className="min-w-0">
          <div className="flex items-baseline justify-between"><h2 className="text-[22px] font-extrabold tracking-[-0.02em]">Mine kurser</h2><Link href="/forloeb" className="inline-flex items-center gap-1 text-[13.5px] font-semibold hover:underline">Se alle kurser<ArrowRightIcon size={13} weight="bold" /></Link></div>
          <ul className="mt-[clamp(6px,1.3vh,12px)] grid gap-4 sm:grid-cols-3">
            {mine.map((k) => {
              const p = Math.round((k.done / k.total) * 100), done = k.done >= k.total;
              return (
                <li key={k.slug} className="min-w-0">
                  <Link href={k.locked ? "/forloeb" : k.href} className={`${CARD} flex h-full flex-col p-3 transition hover:border-[#FF7A2F]/50`}>
                    <span className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-[12px]"><Image src={k.img} alt="" fill sizes="320px" className={`object-cover ${k.locked ? "opacity-60 grayscale" : ""}`} /></span>
                    <b className="mt-2.5 block truncate px-1 text-[15.5px] font-semibold">{k.t}</b>
                    <span className="mt-1.5 flex items-center gap-3 px-1"><span className="h-2 flex-1 overflow-hidden rounded-full bg-[#ebebee]"><span className="block h-full rounded-full" style={{ width: `${p}%`, background: BAR }} /></span><b className="text-[15px] tabular-nums">{p}%</b>{done && <CheckIcon size={16} weight="bold" className="text-[#FF7A2F]" />}{!done && !k.locked && p > 0 && <span className="text-[13.5px] font-semibold text-[#d9541e]">Fortsæt</span>}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* I dag */}
        <section className="lg:border-l lg:border-[#141416]/10 lg:pl-5">
          <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">I dag</h2>
          <div className="mt-[clamp(6px,1.3vh,12px)] flex flex-col gap-[clamp(6px,1.3vh,12px)]">
            <div data-tour="dagens-oevelse" className={`${CARD} flex flex-wrap items-center gap-x-4 gap-y-2 p-3`}>
              <span className="relative aspect-[124/72] w-[clamp(84px,7vw,124px)] shrink-0 overflow-hidden rounded-[12px]"><Image src="/img/kort-mails.webp" alt="" fill sizes="124px" className="object-cover" /></span>
              <span className="min-w-[150px] flex-1 leading-tight"><b className="block text-[18px] font-semibold">Dagens øvelse</b><span className="mt-1 block text-[13.5px] text-heading/70">Forbedr en kundemail med AI</span></span>
              <Link href="/sandkasse" className={OUTLINE}>Start øvelse<ArrowRightIcon size={13} weight="bold" /></Link>
            </div>
            <div data-tour="fra-leder" className={`${CARD} flex flex-wrap items-center gap-x-4 gap-y-2 p-4`}>
              <span className="min-w-[180px] flex-1 leading-tight"><b className="block text-[18px] font-semibold">Fra din leder</b><b className="mt-1 block text-[14.5px]">Gennemfør lektion {current.done + 1}</b><span className="mt-0.5 block text-[13px] text-heading/65">En del af jeres AI-kompetenceforløb for teamet.</span></span>
              <Link href={current.href} className={OUTLINE}>Inden fredag</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Content />
    </Suspense>
  );
}
