"use client";

// Kurser (Marco 2026-11-30): page heading like Udforsk/Præstationer, a wide "Fortsæt hvor du slap" card with a small
// learning-time card beside it, then every course as the same card as "Fortsæt læringen" on the dashboard, in a grid
// with status filters. Real data; example courses (marked) only when the database has none.
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, ChatCircleDotsIcon, HeartIcon, ClockIcon, LockSimpleIcon, FileTextIcon, MicrosoftOutlookLogoIcon, PlayIcon, SparkleIcon } from "@phosphor-icons/react";
import { LAB_KURSER } from "./lab-kurser";
import { fmtMin, type LearningDay, type OverblikCourse } from "./Overblik";

const LOOK: Record<string, { bg: string; fg: string; Icon: typeof SparkleIcon; d: string }> = {
  chatgpt: { bg: "#d8f1e3", fg: "#2f9b67", Icon: ChatCircleDotsIcon, d: "Skriv bedre prompts og få præcise svar hver dag." },
  claude: { bg: "#fbe1d6", fg: "#e2643f", Icon: SparkleIcon, d: "Brug Claude til lange tekster, analyse og overblik." },
  copilot: { bg: "#dde6fb", fg: "#3d63d1", Icon: MicrosoftOutlookLogoIcon, d: "Spar tid i Outlook, Word og Teams med Copilot." },
};
const FALLBACK = { bg: "#f3eeeb", fg: "#8a817c", Icon: SparkleIcon, d: "Lær at bruge AI sikkert og effektivt i dit arbejde." };
const EXAMPLE: OverblikCourse[] = [
  { slug: "claude", title: "Claude til tekst og analyse", level: "Øvet", status: "I gang", p: 35, done: 3, total: 8, minutes: 95, modules: [], nextHref: null },
  { slug: "chatgpt", title: "ChatGPT i hverdagen", level: "Begynder", status: "Ikke startet", p: 0, done: 0, total: 8, minutes: 80, modules: [], nextHref: null },
  { slug: "copilot", title: "Copilot i Microsoft 365", level: "Begynder", status: "Færdig", p: 100, done: 6, total: 6, minutes: 60, modules: [], nextHref: null },
];
// Example minutes for the last 7 days, labelled with the real weekdays so today is always the last bar.
const DOW = ["Søn", "Man", "Tir", "Ons", "Tor", "Fre", "Lør"];
const EXAMPLE_MINUTES = [25, 40, 15, 55, 30, 0, 20];
const exampleDays = (): LearningDay[] => EXAMPLE_MINUTES.map((minutes, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return { label: DOW[d.getDay()], minutes }; });
const FILTERS = ["Alle", "I gang", "Ikke startet", "Færdig"] as const;

function cta(c: OverblikCourse) {
  if (c.status === "Færdig") return { label: "Gennemført", tag: "bg-[#fff1c2] text-[#8a6a00]", bar: "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)", go: "Repetér" };
  if (c.status === "I gang") return { label: "I gang", tag: "bg-[linear-gradient(180deg,#FFC542_0%,#FF7A2F_50%,#EC333B_100%)] text-pf-white", bar: "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)", go: `Fortsæt (${c.p}%)` };
  return { label: "Ikke startet", tag: "bg-pf-white/80 text-pf-muted", bar: "transparent", go: "Start kurset" };
}

export function KurserSide({ courses: real, days: realDays }: { courses: OverblikCourse[]; days: LearningDay[] }) {
  // The same courses as the dashboard, with their pictures (Marco 2026-11-30). Real course data comes later.
  void real; void EXAMPLE;
  const demo = true;
  const courses: (OverblikCourse & { img?: string; d?: string; locked?: string })[] = LAB_KURSER.map((k, i) => ({ locked: k.locked ? LAB_KURSER[i - 1].t : undefined, slug: k.slug, title: k.t, d: k.d, img: k.img || undefined, level: "Begynder", status: k.done === 0 ? "Ikke startet" : k.done >= k.total ? "Færdig" : "I gang", p: Math.round((k.done / k.total) * 100), done: k.done, total: k.total, minutes: k.min, modules: [], nextHref: k.href }));
  const days = demo || realDays.every((d) => d.minutes === 0) ? exampleDays() : realDays.slice(-7);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Alle");
  const [saved, setSaved] = useState<string[]>([]);
  const current = courses.find((c) => c.status === "I gang") ?? courses.find((c) => c.status === "Ikke startet" && !c.locked);
  const shown = courses.filter((c) => filter === "Alle" || c.status === filter);
  const GOAL = 20, LAST_WEEK = 145;
  const total = days.reduce((s, d) => s + d.minutes, 0), max = Math.max(GOAL * 1.4, ...days.map((d) => d.minutes));
  const delta = total - LAST_WEEK;
  const href = (c: OverblikCourse) => c.nextHref ?? `/forloeb/${c.slug}`;

  return (
    <div className="flex flex-col gap-5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <h1 className="sr-only">Kurser</h1>

      <section className="grid h-[260px] shrink-0 gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        {/* Continue where you left off */}
        {current && (() => {
          const look = LOOK[current.slug] ?? FALLBACK;
          return (
            <Link href={href(current)} className="group relative flex items-center gap-6 overflow-hidden rounded-[20px] p-6 pl-[469px] text-pf-white" style={{ background: "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)" }}>
              {/* The picture fills the card's left side, edge to edge (top, left and bottom). */}
              {current.img ? <img src={current.img} alt="" className="absolute inset-y-2 left-2 h-[calc(100%-1rem)] w-[437px] rounded-[14px] object-cover" /> : <span className="grid size-24 shrink-0 place-items-center rounded-[18px]" style={{ background: look.bg }}><look.Icon size={46} weight="fill" style={{ color: look.fg }} /></span>}
              <span className="min-w-0 flex-1">
                <span className="block -translate-y-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#ffb27a]">Fortsæt hvor du slap</span>
                <b className="mt-1 block -translate-y-2 text-[22px] font-bold leading-tight">{current.title}</b>
                <span className="mt-1 block -translate-y-2 text-[13px] text-pf-white/70">{current.done} af {current.total} lektioner · {current.level}</span>
                <span className="mt-3 flex items-center gap-4"><span className="block h-2 flex-1 overflow-hidden rounded-full bg-pf-white/15"><span className="block h-full rounded-full" style={{ background: "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)", width: `${Math.max(current.p, 3)}%` }} /></span><span className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white transition group-hover:-translate-y-px" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}><PlayIcon size={14} weight="fill" />{current.p > 0 ? "Fortsæt" : "Start"}</span></span>
              </span>
            </Link>
          );
        })()}
        {/* Learning time */}
        <div className="flex flex-col rounded-[20px] bg-pf-white p-5">
          <div className="flex items-baseline justify-between">
            <h2 className="text-[15px] font-semibold">Læringstid</h2>
            <span className="text-[12px] text-pf-muted">Seneste 7 dage</span>
          </div>
          {/* Total, compared with last week (Marco 2026-11-30, option 3). Example figure until real history exists. */}
          <div className="mt-1 flex items-baseline gap-2">
            <b className="text-[26px] font-bold tracking-[-0.02em]">{fmtMin(total)}</b>
            <span className={`text-[12.5px] font-semibold ${delta >= 0 ? "text-[#2f9b67]" : "text-[#EC333B]"}`}>{delta >= 0 ? "+" : "−"}{fmtMin(Math.abs(delta))} fra sidste uge</span>
          </div>
          {/* Bars with the daily goal as a dashed line (option 1): days that reach the goal are orange, the rest grey.
              Hover shows the minutes. */}
          <div className="relative mt-auto flex h-[88px] items-end gap-2 pt-3">
            <span aria-hidden className="pointer-events-none absolute inset-x-0 z-[1] border-t border-dashed border-[#201613]/30" style={{ bottom: `${18 + 16 + (GOAL / max) * 48}px` }} />
            <span className="pointer-events-none absolute right-0 z-[1] -translate-y-full pb-0.5 text-[10px] font-semibold text-[#201613]/50" style={{ bottom: `${18 + 16 + (GOAL / max) * 48}px` }}>Mål {GOAL} min</span>
            {days.map((d, i) => (
              <div key={i} className="group relative flex flex-1 flex-col items-center gap-1">
                <span className={`flex w-full items-start justify-center rounded-t-[6px] pt-1 text-[9.5px] font-bold leading-none ${d.minutes >= GOAL ? "text-white" : "text-[#201613]/55"}`} style={{ height: d.minutes === 0 ? "3px" : `${16 + (d.minutes / max) * 48}px`, background: d.minutes >= GOAL ? "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" : "var(--pf-f3eeeb)" }} title={`${d.label}: ${d.minutes} min`}>{d.minutes > 0 && `${d.minutes} min`}</span>
                {d.minutes === 0 && <span className="-order-1 text-[9.5px] font-bold leading-none text-[#201613]/45">0 min</span>}
                <span className={`text-[10.5px] ${i === days.length - 1 ? "font-bold text-[#201613]" : "text-pf-muted"}`}>{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex min-h-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[19px] font-bold">Alle kurser <span className="text-[13px] font-medium text-pf-muted">({courses.length})</span></h2>
          <div className="inline-flex rounded-full bg-pf-white p-1">
            {FILTERS.map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-full px-3.5 py-1 text-[12.5px] font-semibold transition ${filter === f ? "bg-[linear-gradient(180deg,#FFC542_0%,#FF7A2F_50%,#EC333B_100%)] text-pf-white" : "text-heading hover:bg-[var(--pf-f3eeeb)]"}`}>{f}</button>
            ))}
          </div>
        </div>
        <div className="-mx-1 mt-3 grid min-h-0 flex-1 auto-rows-max gap-4 overflow-y-auto px-1 pb-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((c) => {
            const look = LOOK[c.slug] ?? FALLBACK, st = cta(c), on = saved.includes(c.slug);
            return (
              <article key={c.slug} className="flex flex-col rounded-[16px] bg-pf-white p-3">
                {/* Locked until the course before it is finished (Marco 2026-12-01). */}
                <Link href={href(c)} aria-disabled={c.locked ? true : undefined} className={`relative grid h-[200px] place-items-center overflow-hidden rounded-[12px] transition ${c.locked ? "pointer-events-none" : "hover:brightness-[.97]"}`} style={{ background: look.bg }}>
                  {c.img ? <img src={c.img} alt="" className={`absolute inset-0 size-full object-cover ${c.locked ? "opacity-40 grayscale" : ""}`} /> : <span className="grid size-full place-items-center" style={{ background: "linear-gradient(135deg, #fbe5db 0%, #f6d3c3 100%)" }}><SparkleIcon size={56} weight="fill" className="text-[#e2643f]" /></span>}
                  {c.locked ? <span className="relative grid size-12 place-items-center rounded-full bg-[#201613]/75 text-pf-white"><LockSimpleIcon size={22} weight="fill" /></span> : <span className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.04em] ${st.tag}`}>{st.label}</span>}
                </Link>
                <h3 className="mt-3 truncate text-[15px] font-semibold">{c.title}</h3>
                <p className="mt-0.5 truncate text-[12px] text-pf-muted">{c.d ?? look.d}</p>
                <div className="mt-2.5 flex items-center justify-between text-[11.5px]">
                  <span className="flex items-center gap-1"><FileTextIcon size={13} className="text-pf-muted" />{c.total} lektioner</span>
                  <span className="flex items-center gap-1"><ClockIcon size={13} className="text-pf-muted" />{fmtMin(c.minutes)}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--pf-f3eeeb)]"><div className="h-full rounded-full" style={{ width: `${c.p}%`, background: st.bar }} /></div>
                <div className="mt-2.5 flex items-center justify-between">
                  {c.locked ? (
                    <span className="min-w-0 truncate text-[12px] text-pf-muted">Låst · gennemfør &ldquo;{c.locked}&rdquo; først</span>
                  ) : (
                    <Link href={href(c)} className="inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold text-white transition hover:-translate-y-px" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}>{st.go}<ArrowRightIcon size={12} weight="bold" /></Link>
                  )}
                  <button type="button" onClick={() => setSaved((s) => (on ? s.filter((x) => x !== c.slug) : [...s, c.slug]))} aria-pressed={on} aria-label={on ? `Fjern ${c.title} fra favoritter` : `Tilføj ${c.title} til favoritter`} className="grid size-7 place-items-center rounded-full text-pf-muted hover:bg-[var(--pf-f3eeeb)] hover:text-heading">
                    <HeartIcon size={18} weight={on ? "fill" : "regular"} className={on ? "text-[#EC333B]" : ""} />
                  </button>
                </div>
              </article>
            );
          })}
          {shown.length === 0 && <p className="rounded-[16px] bg-pf-white px-5 py-8 text-center text-[13px] text-pf-muted sm:col-span-2 xl:col-span-3">Ingen kurser i denne kategori.</p>}
        </div>
      </section>
    </div>
  );
}
