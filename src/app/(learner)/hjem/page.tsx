import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { CaretLeftIcon, LockSimpleIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { LAB_KURSER as COURSES } from "@/components/platform/kurser/lab-kurser";
import { demoStreak } from "@/components/platform/demo-data";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { activityStreak } from "@/server/platform/views";

// Example tools for the role "Ledelse" (later: from the job chosen at sign-up).
const TOOLS = [
  { n: "Claude", d: "Tekst, analyse og overblik", logo: "/img/logos/claude.png" },
  { n: "Fireflies", d: "Referater af møder", logo: "/img/logos/fireflies.png" },
  { n: "Gamma", d: "Præsentationer på minutter", logo: "/img/logos/gamma.png" },
  { n: "Notion AI", d: "Noter og planer", logo: "/img/logos/notion.png" },
];

export const metadata: Metadata = { title: "Dashboard" };

// Dashboard (Marco 2026-11-30: "det her skal være vores dashboard for nu"), built card by card in the card lab
// (/kort/velkomst). Course cards, tools and today's tasks are example content for now.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/hjem");
  // Same streak as Præstationer: the real one, otherwise the shared example.
  const real = await activityStreak(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  const { streak, week } = real.streak ? real : demoStreak;
  return (
    <div data-pf-cream data-dash className="-mb-6 flex flex-col gap-4">
      <div className="flex gap-4">
        <div className="flex flex-1 flex-col gap-4">
          {/* Hero (Marco 2026-12-02): his Sofia picture as the banner, the weekly goal on the dark left side. */}
          <section className="relative -mt-1 h-[210px] overflow-hidden rounded-[16px] bg-[#1a0f0c] text-white">
            <Image src="/img/hero-sofia.webp" alt="" fill priority sizes="1100px" className="object-cover object-[70%_18%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#1a0f0c]/85 via-[#1a0f0c]/35 to-transparent" />
            <div className="relative flex h-full max-w-[560px] flex-col justify-center px-[34px]">
              <p className="text-[13px] font-medium text-white/80">Ugens mål</p>
              <h1 className="mt-2 text-[34px] font-bold leading-[1.08] tracking-[-0.025em]" style={{ color: "#fff" }}>Du er 2 lektioner fra dit ugemål</h1>
              <p className="mt-2 text-[13px] text-white/80">Tag én i dag, så er du næsten i mål.</p>
              <Link href="/forloeb" className="mt-4 inline-flex h-10 w-fit items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold text-white transition hover:-translate-y-px" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}>Tag en lektion <CaretRightIcon size={13} weight="bold" /></Link>
            </div>
          </section>
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#201613]">Fortsæt din træning</h2>
            <div className="flex gap-2">
              <button type="button" aria-label="Forrige" className="grid size-8 place-items-center rounded-full border border-[#201613]/20 text-[#201613]/70 hover:border-[#201613]/40 hover:text-[#201613]"><CaretLeftIcon size={13} weight="bold" /></button>
              <button type="button" aria-label="Næste" className="grid size-8 place-items-center rounded-full border border-[#201613]/20 text-[#201613]/70 hover:border-[#201613]/40 hover:text-[#201613]"><CaretRightIcon size={13} weight="bold" /></button>
            </div>
          </div>
          {/* Three empty cards under the welcome card (Marco 2026-11-30); content comes next. */}
          <div className="grid grid-cols-3 gap-4">
            {COURSES.slice(0, 3).map((c, k) => (
              <section key={c.t} className="flex flex-col rounded-[16px] bg-white p-3">
                <span className="relative block"><img src={c.img} alt="" className={`h-[148px] w-full rounded-[12px] object-cover ${c.locked ? "opacity-40 grayscale" : ""}`} />{c.locked && <span className="absolute inset-0 grid place-items-center"><span className="grid size-11 place-items-center rounded-full bg-[#201613]/75 text-white"><LockSimpleIcon size={20} weight="fill" /></span></span>}</span>
                <div className="flex flex-1 flex-col px-1 pb-0.5 pt-2.5">
                  <h3 className="truncate text-[15px] font-semibold text-[#201613]">{c.t}</h3>
                  <p className="mt-0.5 text-[12.5px] text-[#201613]/55">{c.done} af {c.total} lektioner · {c.min} min tilbage</p>
                  {/* Progress line */}
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f3eeeb]"><div className="h-full rounded-full" style={{ width: `${Math.round((c.done / c.total) * 100)}%`, background: "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }} /></div>
                  {c.locked ? <span className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-full bg-[#f3eeeb] text-[13px] font-semibold text-[#201613]/50">Låst</span> : <Link href={c.href} className={`mt-3 inline-flex h-9 w-full items-center justify-center rounded-full text-[13px] font-semibold transition ${k === 0 ? "text-white" : "bg-[#f3eeeb] text-[#201613] hover:bg-[#ebe4e0]"}`} style={k === 0 ? { background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" } : undefined}>{c.done ? "Fortsæt" : "Start"}</Link>}
                </div>
              </section>
            ))}
          </div>
          {/* Weekly streak (from the earlier dashboard): this week's days, practised days as our flame. */}
          <section className="flex items-center gap-6 rounded-[16px] bg-white px-6 py-4">
            <div className="shrink-0 leading-tight"><b className="block text-[22px] font-bold tracking-[-0.02em] text-[#201613]">{streak} {streak === 1 ? "dag" : "dage"} i træk</b><span className="text-[13px] text-[#201613]/55">Bliv ved, du er godt i gang</span></div>
            <div className="grid flex-1 grid-cols-7 gap-2">
              {["Man", "Tir", "Ons", "Tor", "Fre", "Lør", "Søn"].map((d, i) => (
                <div key={d} className="flex flex-col items-center gap-1">
                  <img src={week[i] ? "/img/flamme.webp" : "/img/flamme-graa.webp"} alt="" className={`h-7 w-auto ${week[i] ? "" : "opacity-25"}`} />
                  <span className={`text-[12px] ${week[i] ? "font-semibold text-[#201613]" : "text-[#201613]/45"}`}>{d}</span>
                </div>
              ))}
            </div>
          </section>
          {/* Tools for your role (Marco 2026-11-30): AI software that fits the job you chose at sign-up. Example: Ledelse. */}
          <div className="flex items-baseline justify-between">
            <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#201613]">Værktøjer til din stilling</h2>
            <Link href="/udforsk" className="inline-flex items-center gap-1 text-[13px] font-medium text-[#201613]/60 hover:text-[#201613]">Se mere<CaretRightIcon size={12} weight="bold" /></Link>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {TOOLS.map((t) => (
              <Link key={t.n} href="/udforsk" className="flex items-center gap-3 rounded-[16px] bg-white px-4 py-5 transition hover:-translate-y-0.5">
                <img src={t.logo} alt="" className="size-10 shrink-0 rounded-[10px] object-contain" />
                <span className="min-w-0 leading-tight"><b className="block truncate text-[14px] font-semibold text-[#201613]">{t.n}</b><span className="block truncate text-[12px] text-[#201613]/55">{t.d}</span></span>
              </Link>
            ))}
          </div>
        </div>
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
