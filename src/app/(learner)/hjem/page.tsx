import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { LAB_KURSER } from "@/components/platform/kurser/lab-kurser";
import { Tour } from "@/components/platform/tour/Tour";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { demoCourse } from "@/server/courses/demo-forloeb";

export const metadata: Metadata = { title: "Dashboard" };

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const OUTLINE = "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-[#FF7A2F] px-5 text-[13.5px] font-semibold text-[#d9541e] transition hover:bg-[#fff1e6]";

// Dashboard (Marco 2026-12-02 reference): greeting, Sofia hero with the next lesson, Mine kurser and I dag side by
// side, and Øvemiljø at the bottom. Course data = the example courses on Kurser; "Fra din leder" is example content.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/hjem");
  const first = ctx.user.name?.trim().split(/\s+/)[0] ?? "";
  const name = first === "Marco" || ctx.user.email.startsWith("demo@") ? "Marco" : first;
  const hour = Number(new Intl.DateTimeFormat("da-DK", { hour: "numeric", hourCycle: "h23", timeZone: "Europe/Copenhagen" }).format(new Date()));
  const hello = hour < 10 ? "Godmorgen" : hour < 18 ? "Goddag" : "Godaften";

  const current = LAB_KURSER.find((k) => k.done > 0 && k.done < k.total) ?? LAB_KURSER[0];
  const nextLesson = demoCourse(current.slug)?.lessons[current.done];
  const pct = Math.round((current.done / current.total) * 100);
  const mine = LAB_KURSER.slice(0, 3);

  // Never scrolls (Marco): the page fills the window; the hero takes what is left and shrinks on short screens.
  return (
    <div data-pf-cream className="flex flex-col gap-[clamp(10px,2.2vh,20px)] text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      {/* First login: Sofia and Miwa show people around (replaces Udforsk, Marco 2026-12-02). */}
      <Tour name={name} nextHref={current.href} />
      <header className="shrink-0">
        <h1 className="text-[clamp(22px,3.4vh,28px)] font-extrabold leading-tight tracking-[-0.025em]">{hello}{name ? `, ${name}` : ""}</h1>
        <p className="mt-0.5 text-[clamp(14px,2vh,16px)] text-heading/70">Klar til at tage næste skridt med AI i dit arbejde?</p>
      </header>

      {/* Hero: Marco's background, Sofia cut out on top so she pokes up over the card (Marco 2026-12-02). */}
      <div data-tour="hero" className="relative min-h-[140px] flex-1 lg:max-h-[250px]">
        <section className="relative h-full overflow-hidden rounded-[22px] bg-[#1a0f0c] text-white">
          <Image src="/img/hero-bg.webp" alt="" fill priority sizes="1400px" className="object-cover object-[75%_50%]" />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#1a0f0c]/90 via-[#1a0f0c]/45 to-transparent" />
          <div className="relative flex h-full max-w-[640px] flex-col justify-center px-10">
            <span className="w-fit rounded-full px-3 py-1 text-[12.5px] font-semibold [@media(max-height:800px)]:hidden" style={{ background: ORANGE }}>Næste lektion</span>
            <h2 className="mt-3 text-[clamp(26px,4.4vh,38px)] [@media(max-height:800px)]:mt-0 font-extrabold leading-[1.05] tracking-[-0.03em]" style={{ color: "#fff" }}>{current.t}</h2>
            {nextLesson && <p className="mt-1.5 text-[16px] text-white/85">Lektion {current.done + 1} · {nextLesson.t}</p>}
            <p className="mt-2 flex items-center gap-3 text-[13px] text-white/75 [@media(max-height:800px)]:hidden">
              {nextLesson && <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1"><PlayIcon size={12} weight="fill" />{nextLesson.min} min</span>}
              <span>Sidst aktiv: for 2 timer siden</span>
            </p>
            <div className="mt-[clamp(8px,1.8vh,16px)] flex items-center gap-5">
              <Link href={current.href} className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(236,51,59,.7)] transition hover:-translate-y-px" style={{ background: ORANGE }}><PlayIcon size={15} weight="fill" />Fortsæt lektion</Link>
              <span className="flex items-center gap-3 whitespace-nowrap text-[13px] text-white/80"><span className="h-2 w-[180px] overflow-hidden rounded-full bg-white/15"><span className="block h-full rounded-full" style={{ width: `${pct}%`, background: BAR }} /></span>{pct}% gennemført</span>
            </div>
          </div>
        </section>
        <Image src="/img/sofia-hero-cut.png" alt="Sofia" width={574} height={640} priority unoptimized className="pointer-events-none absolute bottom-0 left-[70%] hidden h-[128%] w-auto -translate-x-1/2 select-none drop-shadow-[0_10px_30px_rgba(0,0,0,.45)] md:block" />
      </div>

      <div className="grid shrink-0 gap-5 lg:grid-cols-2">
        {/* Mine kurser */}
        <section data-tour="mine-kurser">
          <div className="flex items-baseline justify-between"><h2 className="text-[22px] font-extrabold tracking-[-0.02em]">Mine kurser</h2><Link href="/forloeb" className="inline-flex items-center gap-1 text-[13.5px] font-semibold hover:underline">Se alle kurser<ArrowRightIcon size={13} weight="bold" /></Link></div>
          <ul className="mt-[clamp(6px,1.3vh,12px)] flex flex-col gap-[clamp(4px,1.1vh,12px)]">
            {mine.map((k, i) => {
              const p = Math.round((k.done / k.total) * 100), done = k.done >= k.total;
              const n = demoCourse(k.slug)?.lessons[k.done];
              const sub = done ? "Kursus fuldført" : k.locked ? `Starter efter: ${mine[i - 1]?.t ?? ""}` : n ? `Næste: Lektion ${k.done + 1} – ${n.t}` : "";
              return (
                <li key={k.slug}>
                  <Link href={k.locked ? "/forloeb" : k.href} className="flex items-center gap-4 rounded-[16px] p-1.5 transition hover:bg-pf-white">
                    <span className="relative h-[clamp(40px,7.5vh,68px)] w-[clamp(72px,13.3vh,120px)] shrink-0 overflow-hidden rounded-[12px]"><Image src={k.img} alt="" fill sizes="120px" className={`object-cover ${k.locked ? "opacity-60 grayscale" : ""}`} /></span>
                    <span className="min-w-0 flex-1">
                      <b className="block truncate text-[15.5px]">{k.t}</b>
                      <span className="mt-1.5 flex items-center gap-3"><span className="h-2 flex-1 overflow-hidden rounded-full bg-[#ece4df]"><span className="block h-full rounded-full" style={{ width: `${p}%`, background: BAR }} /></span><b className="w-12 text-right text-[15px] tabular-nums">{p}%</b>{done && <CheckIcon size={16} weight="bold" className="text-[#FF7A2F]" />}</span>
                      <span className="mt-1 flex items-center gap-1.5 truncate text-[12.5px] text-heading/65"><PlayIcon size={11} />{sub}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* I dag */}
        <section className="lg:border-l lg:border-[#201613]/10 lg:pl-5">
          <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">I dag</h2>
          <div className="mt-[clamp(6px,1.3vh,12px)] flex flex-col gap-[clamp(6px,1.3vh,12px)]">
            <div data-tour="dagens-oevelse" className={`${CARD} flex items-center gap-4 p-3`}>
              <span className="relative h-[72px] w-[124px] shrink-0 overflow-hidden rounded-[12px]"><Image src="/img/kort-mails.webp" alt="" fill sizes="124px" className="object-cover" /></span>
              <span className="min-w-0 flex-1 leading-tight"><b className="block text-[18px] font-extrabold">Dagens øvelse</b><span className="mt-1 block text-[13.5px] text-heading/70">Forbedr en kundemail med AI</span></span>
              <Link href="/sandkasse" className={OUTLINE}>Start øvelse<ArrowRightIcon size={13} weight="bold" /></Link>
            </div>
            <div data-tour="fra-leder" className={`${CARD} flex items-center gap-4 p-4`}>
              <span className="min-w-0 flex-1 leading-tight"><b className="block text-[18px] font-extrabold">Fra din leder</b><b className="mt-1 block text-[14.5px]">Gennemfør lektion {current.done + 1}</b><span className="mt-0.5 block text-[13px] text-heading/65">En del af jeres AI-kompetenceforløb for teamet.</span></span>
              <Link href={current.href} className={OUTLINE}>Inden fredag</Link>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom row */}
      <div className="grid shrink-0 gap-5 border-t border-[#201613]/10 pt-[clamp(10px,2vh,20px)] lg:grid-cols-2">
        <div data-tour="bund-oevemiljoe" className="flex items-center justify-between gap-4 px-2"><span className="leading-tight"><b className="block text-[20px] font-extrabold">Øvemiljø</b><span className="mt-1 block text-[13.5px] text-heading/70">Træn det, du har lært, i praksis med realistiske opgaver.</span></span><Link href="/sandkasse" className={OUTLINE}>Gå til øvemiljø<ArrowRightIcon size={13} weight="bold" /></Link></div>
        <div data-tour="bund-playbook" className="flex items-center justify-between gap-4 px-2 lg:border-l lg:border-[#201613]/10 lg:pl-5"><span className="leading-tight"><b className="block text-[20px] font-extrabold">Playbook</b><span className="mt-1 block text-[13.5px] text-heading/70">Færdige AI-skabeloner, prompts og workflows til dit arbejde.</span></span><Link href="/playbook" className={OUTLINE}>Åbn Playbook<ArrowRightIcon size={13} weight="bold" /></Link></div>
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
