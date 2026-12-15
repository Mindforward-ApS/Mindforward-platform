"use client";

// Kurser (Marco 2026-11-30): page heading like Udforsk/Præstationer, a wide "Fortsæt hvor du slap" card with the
// dashboard's Læringstid card beside it (2026-12-06), then every course as the same card as "Fortsæt læringen" on the dashboard, in a grid
// with status filters. Real data; example courses (marked) only when the database has none.
import Link from "next/link";
import { useState } from "react";
import { ChatCircleDotsIcon, LockSimpleIcon, MicrosoftOutlookLogoIcon, PlayIcon, SparkleIcon } from "@phosphor-icons/react";
import { LAB_KURSER } from "./lab-kurser";
import { Laeringstid } from "@/components/platform/oversigt/Laeringstid";
import { fmtMin, type LearningDay, type OverblikCourse } from "./Overblik";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n";

// `d` is a key in t.learn.coursesLab.
const LOOK: Record<string, { bg: string; fg: string; Icon: typeof SparkleIcon; d: "lookChatgpt" | "lookClaude" | "lookCopilot" | "lookFallback" }> = {
  chatgpt: { bg: "#d8f1e3", fg: "#2f9b67", Icon: ChatCircleDotsIcon, d: "lookChatgpt" },
  claude: { bg: "#fbe1d6", fg: "#e2643f", Icon: SparkleIcon, d: "lookClaude" },
  copilot: { bg: "#dde6fb", fg: "#3d63d1", Icon: MicrosoftOutlookLogoIcon, d: "lookCopilot" },
};
const FALLBACK = { bg: "#f0f0f2", fg: "#8a817c", Icon: SparkleIcon, d: "lookFallback" as const };
const EXAMPLE: OverblikCourse[] = [
  { slug: "claude", title: "Claude til tekst og analyse", level: "Øvet", status: "I gang", p: 35, done: 3, total: 8, minutes: 95, modules: [], nextHref: null },
  { slug: "chatgpt", title: "ChatGPT i hverdagen", level: "Begynder", status: "Ikke startet", p: 0, done: 0, total: 8, minutes: 80, modules: [], nextHref: null },
  { slug: "copilot", title: "Copilot i Microsoft 365", level: "Begynder", status: "Færdig", p: 100, done: 6, total: 6, minutes: 60, modules: [], nextHref: null },
];
const FILTERS = ["Alle", "I gang", "Ikke startet", "Færdig"] as const;


export function KurserSide({ courses: real, days: realDays }: { courses: OverblikCourse[]; days: LearningDay[] }) {
  // The same courses as the dashboard, with their pictures (Marco 2026-11-30). Real course data comes later.
  // Real learning days are not shown yet: the Læringstid card uses example minutes like the dashboard.
  void real; void EXAMPLE; void realDays;
  const t = useT();
  const tl = t.learn.coursesLab;
  const lab = t.learn.lab;
  const courses: (OverblikCourse & { img?: string; d?: string; locked?: string })[] = LAB_KURSER.map((k, i) => ({ locked: k.locked ? lab[LAB_KURSER[i - 1].slug].t : undefined, slug: k.slug, title: lab[k.slug].t, d: lab[k.slug].d, img: k.img || undefined, level: tl.beginner, status: k.done === 0 ? "Ikke startet" : k.done >= k.total ? "Færdig" : "I gang", p: Math.round((k.done / k.total) * 100), done: k.done, total: k.total, minutes: k.min, modules: [], nextHref: k.href }));
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Alle");
  const current = courses.find((c) => c.status === "I gang") ?? courses.find((c) => c.status === "Ikke startet" && !c.locked);
  const shown = courses.filter((c) => filter === "Alle" || c.status === filter);
  const href = (c: OverblikCourse) => c.nextHref ?? `/forloeb/${c.slug}`;

  return (
    <div className="flex flex-col gap-5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <h1 className="sr-only">{t.learn.courses.title}</h1>

      <section className="grid h-[260px] shrink-0 gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        {/* Continue where you left off */}
        {current && (() => {
          const look = LOOK[current.slug] ?? FALLBACK;
          return (
            <Link href={href(current)} data-tour="ku-fortsaet" className="group relative flex items-center gap-6 overflow-hidden rounded-[10px] p-6 pl-[469px] text-pf-white" style={{ background: "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)" }}>
              {/* The picture fills the card's left side, edge to edge (top, left and bottom). */}
              {current.img ? <img src={current.img} alt="" className="absolute inset-y-2 left-2 h-[calc(100%-1rem)] w-[437px] rounded-[10px] object-cover" /> : <span className="grid size-24 shrink-0 place-items-center rounded-[10px]" style={{ background: look.bg }}><look.Icon size={46} weight="fill" style={{ color: look.fg }} /></span>}
              <span className="min-w-0 flex-1">
                <span className="block -translate-y-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#ffb27a]">{tl.continueWhere}</span>
                <b className="mt-1 block -translate-y-2 text-[22px] font-semibold leading-tight">{current.title}</b>
                <span className="mt-1 block -translate-y-2 text-[13px] text-pf-white/70">{format(tl.doneOf, { done: current.done, total: current.total, level: current.level })}</span>
                <span className="mt-3 flex items-center gap-4"><span className="block h-2 flex-1 overflow-hidden rounded-full bg-pf-white/15"><span className="block h-full rounded-full" style={{ background: "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)", width: `${Math.max(current.p, 3)}%` }} /></span><span className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white transition group-hover:-translate-y-px" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}><PlayIcon size={14} weight="fill" />{current.p > 0 ? t.learn.common.continue : t.learn.common.start}</span></span>
              </span>
            </Link>
          );
        })()}
        {/* Learning time: the same card as on the dashboard (Marco 2026-12-06). */}
        <div data-tour="ku-tid" className="min-h-0 min-w-0"><Laeringstid /></div>
      </section>

      <section data-tour="ku-alle" className="flex min-h-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[19px] font-bold">{tl.allCourses} <span className="text-[13px] font-medium text-pf-muted">({courses.length})</span></h2>
          {/* Same bar as Værktøjer on the dashboard (Marco 2026-12-07): grey track, white tile on the chosen filter. */}
          <div role="group" aria-label={t.learn.courses.show} className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
            {FILTERS.map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={`h-6 rounded-[6px] px-2 text-[12px] font-semibold transition ${filter === f ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}>{f === "Alle" ? t.learn.courses.all : tl.status[f]}</button>
            ))}
          </div>
        </div>
        {/* One card per course, text only, no progress lines (Marco 2026-12-03). Two columns so all fit without scrolling. */}
        <ul className="mt-3 grid min-h-0 flex-1 auto-rows-fr gap-3 overflow-y-auto pb-1 [scrollbar-width:none] lg:grid-cols-2">
          {shown.map((c) => {
            const done = c.status === "Færdig";
            const sub = done ? tl.courseDone : c.locked ? format(tl.startsAfter, { course: c.locked }) : c.status === "I gang" ? format(tl.nextLesson, { n: c.done + 1 }) : tl.readyToStart;
            return (
              <li key={c.slug}>
                <Link href={c.locked ? "/forloeb" : href(c)} aria-disabled={c.locked ? true : undefined} className={`flex h-full items-center gap-5 rounded-[10px] border border-[#e6e6e9] bg-pf-white p-2 transition ${c.locked ? "cursor-default" : "hover:border-[#141416]/25"}`}>
                  <span className="relative h-full max-h-[150px] min-h-[64px] aspect-[16/9] shrink-0 overflow-hidden rounded-[10px]">
                    {c.img && <img src={c.img} alt="" className={`absolute inset-0 size-full object-cover ${c.locked ? "opacity-60 grayscale" : ""}`} />}
                    {c.locked && <span className="absolute inset-0 grid place-items-center"><span className="grid size-8 place-items-center rounded-full bg-[#201613]/75 text-pf-white"><LockSimpleIcon size={15} weight="fill" /></span></span>}
                  </span>
                  <span className="min-w-0 flex-1 leading-snug">
                    <b className="block truncate text-[clamp(15px,2vh,18px)]">{c.title}</b>
                    <span className="mt-1 block truncate text-[13.5px] text-heading/70">{sub}</span>
                    <span className="mt-0.5 block truncate text-[13px] text-heading/50">{format(t.learn.courses.lessonsTime, { n: c.total, time: fmtMin(t, c.minutes) })}</span>
                  </span>
                  <span className="shrink-0 pr-4 text-right leading-tight">
                    <b className="block text-[clamp(18px,2.6vh,24px)] tabular-nums">{c.p}%</b>
                    <span className="text-[12px] text-heading/55">{t.learn.common.completed}</span>
                  </span>
                </Link>
              </li>
            );
          })}
          {shown.length === 0 && <li className="rounded-[10px] bg-pf-white px-5 py-8 text-center text-[13px] text-pf-muted lg:col-span-2">{tl.noneInCategory}</li>}
        </ul>
      </section>
    </div>
  );
}
