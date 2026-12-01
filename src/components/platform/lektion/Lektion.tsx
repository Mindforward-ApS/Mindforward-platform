"use client";

// Lektion (Marco 2026-12-01 reference): breadcrumb with back and prev/next, title + module progress, a video frame,
// the module's lessons on the right (+ the module quiz last), tabs below (Lektionsinfo, Noter, Ressourcer, Spørgsmål &
// svar) and Forrige / Næste lektion. Text comes from content/forloeb; there is no lesson video yet, so the frame shows
// the course cover with "Video kommer snart". Few icons (Marco: minimise icons) — only status marks and arrows.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon, CheckIcon, PlayIcon } from "@phosphor-icons/react";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";

export interface LektionData {
  crumbs: { course: { label: string; href: string }; module: string; lesson: string };
  title: string;
  lead: string;
  cover: string;
  know: string[];
  tryIt: { text: string; href?: string };
  tool: { name: string; url: string };
  module: { title: string; done: number; total: number; quizHref: string };
  lessons: { href: string; nr: number; title: string; minutes: number; completed: boolean; current: boolean; ready: boolean }[];
  prev?: string;
  next: string;
  lessonSlug: string;
}

const TABS = ["Lektionsinfo", "Noter", "Ressourcer", "Spørgsmål & svar"] as const;

function Mark({ done, current }: { done: boolean; current: boolean }) {
  if (done) return <span className="grid size-6 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: ORANGE }}><CheckIcon size={12} weight="bold" /></span>;
  if (current) return <span className="grid size-6 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: ORANGE }}><PlayIcon size={10} weight="fill" /></span>;
  return <span className="size-6 shrink-0 rounded-full border-[1.5px] border-[#201613]/20" />;
}

function Notes({ slug }: { slug: string }) {
  const key = `noter:${slug}`;
  const [text, setText] = useState("");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
  useEffect(() => { try { setText(localStorage.getItem(key) ?? ""); } catch { /* private mode */ } }, [key]);
  return (
    <textarea
      value={text}
      onChange={(e) => { setText(e.target.value); try { localStorage.setItem(key, e.target.value); } catch { /* private mode */ } }}
      placeholder="Skriv dine egne noter til lektionen. De gemmes kun på denne computer."
      className="h-full min-h-[120px] w-full resize-none rounded-[14px] border border-[var(--pf-ebe4e0)] bg-[#faf7f5] p-4 text-[14px] leading-relaxed outline-none placeholder:text-heading/45 focus:border-[#FF7A2F]"
    />
  );
}

export function Lektion({ d }: { d: LektionData }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Lektionsinfo");
  const pct = d.module.total ? Math.round((d.module.done / d.module.total) * 100) : 0;
  const round = "grid size-10 place-items-center rounded-full border border-[#201613]/15 bg-pf-white text-heading transition hover:border-[#201613]/35";

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      {/* Breadcrumb */}
      <nav aria-label="Brødkrummer" className="flex shrink-0 items-center gap-3">
        <Link href={d.crumbs.course.href} aria-label="Tilbage til forløbet" className={round}><ArrowLeftIcon size={16} weight="bold" /></Link>
        <ol className="flex min-w-0 flex-1 items-center gap-2 text-[14px] font-medium">
          <li><Link href="/forloeb" className="hover:underline">Forløb</Link></li>
          <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/50" /></li>
          <li><Link href={d.crumbs.course.href} className="hover:underline">{d.crumbs.course.label}</Link></li>
          <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/50" /></li>
          <li className="truncate">{d.crumbs.module}</li>
          <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/50" /></li>
          <li aria-current="page" className="truncate font-semibold">{d.crumbs.lesson}</li>
        </ol>
        {d.prev ? <Link href={d.prev} aria-label="Forrige lektion" className={round}><ArrowLeftIcon size={16} weight="bold" /></Link> : <span className={`${round} opacity-40`} aria-hidden><ArrowLeftIcon size={16} weight="bold" /></span>}
        <Link href={d.next} aria-label="Næste" className={round}><ArrowRightIcon size={16} weight="bold" /></Link>
      </nav>

      {/* Title + module progress */}
      <header className="flex shrink-0 items-end justify-between gap-8">
        <div className="min-w-0">
          <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.025em]">{d.title}</h1>
          <p className="mt-1 text-[14.5px] text-heading/70">{d.lead}</p>
        </div>
        <div className="w-[300px] shrink-0">
          <p className="text-[13.5px] font-semibold">Modul fremgang</p>
          <div className="mt-2 flex items-center gap-3">
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#f3ebe5]"><span className="block h-full rounded-full" style={{ width: `${pct}%`, background: BAR }} /></span>
            <b className="text-[14px] tabular-nums">{pct}%</b>
          </div>
        </div>
      </header>

      {/* Video + lessons */}
      <div className="grid min-h-0 shrink-0 grid-cols-[minmax(0,1fr)_340px] gap-4">
        <div className="relative h-[330px] overflow-hidden rounded-[18px] bg-[#201613]">
          <Image src={d.cover} alt="" fill sizes="800px" className="object-cover opacity-80" priority />
          <span className="absolute inset-0 bg-gradient-to-t from-[#1a0f0c]/70 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#201613]/55 text-pf-white backdrop-blur"><PlayIcon size={26} weight="fill" /></span>
          <span className="absolute bottom-4 left-5 rounded-full bg-[#201613]/60 px-3 py-1 text-[12.5px] font-semibold text-pf-white backdrop-blur">Video kommer snart</span>
        </div>
        <aside className={`${CARD} flex h-[330px] min-h-0 flex-col p-4`}>
          <h2 className="truncate text-[16px] font-bold">{d.module.title}</h2>
          <p className="mt-0.5 text-[12.5px] text-heading/60">{d.module.done} af {d.module.total} lektioner gennemført</p>
          <ol className="-mx-2 mt-2 min-h-0 flex-1 overflow-y-auto border-t border-[#f3eeeb] pt-1 [scrollbar-width:none]">
            {d.lessons.map((l) => {
              const row = `flex items-center gap-3 rounded-[12px] px-2 py-2 text-[13.5px] ${l.current ? "bg-[#fff1e6] font-semibold text-[#d9541e]" : ""}`;
              const inner = <><Mark done={l.completed} current={l.current} /><span className="min-w-0 flex-1 truncate">{l.nr}. {l.title}</span><span className={`shrink-0 tabular-nums ${l.current ? "" : "text-heading/55"}`}>{l.ready ? `${l.minutes} min` : "Snart"}</span></>;
              return <li key={l.href}>{l.ready && !l.current ? <Link href={l.href} className={`${row} hover:bg-[#faf7f5]`}>{inner}</Link> : <div aria-current={l.current ? "step" : undefined} className={`${row} ${l.ready ? "" : "text-heading/45"}`}>{inner}</div>}</li>;
            })}
            <li><Link href={d.module.quizHref} className="flex items-center gap-3 rounded-[12px] px-2 py-2 text-[13.5px] hover:bg-[#faf7f5]"><Mark done={false} current={false} /><span className="min-w-0 flex-1 truncate">{d.lessons.length + 1}. Modulquiz</span><span className="text-heading/55">–</span></Link></li>
          </ol>
        </aside>
      </div>

      {/* Tabs */}
      <div className="flex min-h-0 flex-1 flex-col">
        <div role="tablist" aria-label="Lektion" className="flex shrink-0 gap-1 border-b border-[var(--pf-ebe4e0)]">
          {TABS.map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`-mb-px h-10 rounded-t-[10px] border-b-2 px-4 text-[14px] font-semibold transition ${tab === t ? "border-[#FF7A2F] bg-[#fff1e6] text-[#d9541e]" : "border-transparent text-heading/70 hover:text-heading"}`}>{t}</button>
          ))}
        </div>
        <div role="tabpanel" className="min-h-0 flex-1 overflow-y-auto pt-4 [scrollbar-width:none]">
          {tab === "Lektionsinfo" && (
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6">
              <div>
                <h3 className="text-[17px] font-bold">Det lærer du i denne lektion</h3>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {d.know.map((k) => <li key={k} className="flex gap-2.5 text-[14px] leading-snug"><CheckIcon size={15} weight="bold" className="mt-0.5 shrink-0 text-[#FF7A2F]" />{k}</li>)}
                </ul>
              </div>
              <div className="self-start rounded-[16px] bg-[#fff3ea] p-5">
                <h3 className="text-[16px] font-bold">Prøv det selv</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-heading/80">{d.tryIt.text}</p>
                {d.tryIt.href && <Link href={d.tryIt.href} className="mt-3 inline-flex text-[13.5px] font-semibold text-[#d9541e] hover:underline">Åbn øvemiljøet</Link>}
              </div>
            </div>
          )}
          {tab === "Noter" && <Notes slug={d.lessonSlug} />}
          {tab === "Ressourcer" && (
            <ul className={`${CARD} divide-y divide-[#f3eeeb]`}>
              <li><a href={d.tool.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between px-5 py-3.5 text-[14px] font-semibold hover:bg-[#faf7f5]">{d.tool.name}<span className="text-[12.5px] font-normal text-heading/55">Åbner i en ny fane</span></a></li>
              {d.tryIt.href && <li><Link href={d.tryIt.href} className="flex items-center justify-between px-5 py-3.5 text-[14px] font-semibold hover:bg-[#faf7f5]">Øvemiljøet<span className="text-[12.5px] font-normal text-heading/55">Øv med Nordlys Logistik</span></Link></li>}
            </ul>
          )}
          {tab === "Spørgsmål & svar" && (
            <div className={`${CARD} flex items-center justify-between gap-4 p-5`}>
              <p className="text-[14px] text-heading/75">Er der noget i lektionen, du er i tvivl om? Miwa svarer med det samme.</p>
              <Link href="/miwa" className="shrink-0 rounded-full border border-[#201613]/20 px-4 py-2 text-[13.5px] font-semibold hover:bg-[#faf7f5]">Spørg Miwa</Link>
            </div>
          )}
        </div>
      </div>

      {/* Prev / next */}
      <div className="flex shrink-0 items-center justify-between pb-1">
        {d.prev ? <Link href={d.prev} className="inline-flex h-11 items-center gap-2 rounded-full border border-[#201613]/20 bg-pf-white px-5 text-[14px] font-semibold hover:bg-[#faf7f5]"><ArrowLeftIcon size={15} weight="bold" />Forrige lektion</Link> : <span />}
        <Link href={d.next} className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-pf-white transition hover:brightness-105" style={{ background: ORANGE }}>{d.next === d.module.quizHref ? "Til modulquizzen" : "Næste lektion"}<ArrowRightIcon size={15} weight="bold" /></Link>
      </div>
    </div>
  );
}
