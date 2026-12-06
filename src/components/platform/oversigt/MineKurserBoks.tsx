"use client";

// Mine kurser on the dashboard (Marco 2026-12-06, from his reference, without the book icon by the title): one white box
// with the title and ‹ › arrows, two course cards per view that slide sideways. Each card: picture with a heart, the
// title with its star rating, a progress bar with the percent (and Fortsæt on the course in progress), and lessons · time under it.
// Example courses (LAB_KURSER) until real data is wired in.
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { CaretLeftIcon, CaretRightIcon, CheckIcon, ClockIcon, HeartIcon, ListChecksIcon, StarIcon } from "@phosphor-icons/react";

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

export interface KursusKort { slug: string; t: string; img: string; done: number; total: number; min: number; stars: number; locked: boolean; href: string }

export function MineKurserBoks({ courses }: { courses: KursusKort[] }) {
  const row = useRef<HTMLUListElement>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [edge, setEdge] = useState({ start: true, end: courses.length <= 2 });
  const onScroll = () => {
    const r = row.current;
    if (r) setEdge({ start: r.scrollLeft < 4, end: r.scrollLeft + r.clientWidth >= r.scrollWidth - 4 });
  };
  const go = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth, behavior: "smooth" });
  const arrow = (on: boolean) => `grid size-9 place-items-center rounded-[10px] transition disabled:cursor-default ${on ? "bg-[#141416] text-white hover:bg-[#2a2a2e]" : "border border-[#e6e6e9] bg-pf-white text-[#141416]/40"}`;

  return (
    <section data-tour="mine-kurser" aria-label="Mine kurser" className="min-w-0 rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white p-[clamp(12px,1.8vh,18px)]">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Mine kurser</h2>
        <div className="flex items-center gap-2">
          <Link href="/forloeb" className="mr-1 text-[13px] font-semibold text-heading/70 hover:text-heading hover:underline">Se alle</Link>
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Forrige kurser" className={arrow(!edge.start)}><CaretLeftIcon size={14} weight="bold" /></button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Næste kurser" className={arrow(!edge.end)}><CaretRightIcon size={14} weight="bold" /></button>
        </div>
      </div>
      <ul ref={row} onScroll={onScroll} className="mt-[clamp(8px,1.4vh,14px)] grid snap-x snap-mandatory auto-cols-[calc((100%-1rem)/2)] grid-flow-col gap-4 overflow-x-auto [scrollbar-width:none]">
        {courses.map((k) => {
          const p = Math.round((k.done / k.total) * 100), done = k.done >= k.total, on = saved.includes(k.slug);
          return (
            <li key={k.slug} className="relative min-w-0 snap-start">
              <Link href={k.locked ? "/forloeb" : k.href} className="group flex h-full flex-col rounded-[14px] border border-[#ececef] p-2.5 transition hover:border-[#FF7A2F]/50">
                <span className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-[10px] [@media(max-height:760px)]:aspect-[2/1]"><Image src={k.img} alt="" fill sizes="320px" className={`object-cover ${k.locked ? "opacity-60 grayscale" : ""}`} /></span>
                <span className="mt-2.5 flex items-center gap-2 px-0.5"><b className="min-w-0 flex-1 truncate text-[15px] font-semibold">{k.t}</b><span className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold tabular-nums" aria-label={`${k.stars.toLocaleString("da-DK")} ud af 5 stjerner`}>{k.stars.toLocaleString("da-DK", { minimumFractionDigits: 1 })}<StarIcon size={15} weight="fill" className="text-[#FF7A2F]" /></span></span>
                <span className="mt-2 flex items-center gap-2 px-0.5">
                  <span className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#ebebee]"><span className="block h-full rounded-full" style={{ width: `${p}%`, background: BAR }} /></span>
                  <b className="text-[13.5px] tabular-nums text-heading">{p}%</b>
                  {done && <CheckIcon size={14} weight="bold" className="text-[#FF7A2F]" />}
                  {!done && !k.locked && p > 0 && <span className="text-[13px] font-semibold text-[#d9541e]">Fortsæt</span>}
                </span>
                <span className="mt-1.5 flex items-center gap-3 whitespace-nowrap px-0.5 text-[12.5px] text-heading/70">
                  <span className="inline-flex items-center gap-1"><ListChecksIcon size={15} className="shrink-0" />{k.total} lektioner</span>
                  <span className="inline-flex items-center gap-1"><ClockIcon size={15} className="shrink-0" />{k.min} min</span>
                </span>
              </Link>
              {/* Heart: save the course (this page only until there is a backend). Outside the link so it doesn't open it. */}
              <button type="button" onClick={() => setSaved((s) => (on ? s.filter((x) => x !== k.slug) : [...s, k.slug]))} aria-pressed={on} aria-label={on ? `Fjern ${k.t} fra gemte` : `Gem ${k.t}`} className="absolute right-5 top-5 grid size-8 place-items-center rounded-full bg-[#141416]/35 text-white backdrop-blur-sm transition hover:bg-[#141416]/55">
                <HeartIcon size={16} weight={on ? "fill" : "bold"} className={on ? "text-[#FF7A2F]" : ""} />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
