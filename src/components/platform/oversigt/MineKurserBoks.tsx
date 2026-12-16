"use client";

// Mine kurser on the dashboard (Marco 2026-12-06, from his reference, without the book icon by the title; no box
// around it, so it lines up with Værktøjer): the title and ‹ › arrows, two course cards per view that slide sideways.
// Each card: picture with a heart, the title with its star rating, a progress bar, and lessons · time with the percent
// at the far right under it (no Fortsæt, Marco 2026-12-06). Example courses (LAB_KURSER) until real data is wired in.
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { CaretLeftIcon, CaretRightIcon, CheckIcon, ClockIcon, HeartIcon, ListChecksIcon, LockSimpleIcon, StarIcon } from "@phosphor-icons/react";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format, intlTag } from "@/lib/i18n/client";
import { LaastSloer } from "@/components/platform/kurser/LaastSloer";

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

export interface KursusKort { slug: string; t: string; img: string; done: number; total: number; min: number; stars: number; locked: boolean; href: string; /** Modulkort uden billede (de nye kurser): det brune felt med nummeret i stedet. */ felt?: ReactNode; /** Locked with the veil (KURSER_LAAST_SLOER): the short line under the lock. Not clickable. */ veil?: string | null }

// title / tour / perView let Præstationer reuse the same look for "Dine forløb" (Marco 2026-12-06).
export function MineKurserBoks({ courses, title: titleProp, tour = "mine-kurser", perView = 2, fit = false, moreHref = "/forloeb", slim = false }: { courses: KursusKort[]; title?: string; tour?: string; perView?: 2 | 3; fit?: boolean; moreHref?: string; /** Low cards: picture on the left (dashboard, Marco 2026-12-10: more room for Mød Sofia). */ slim?: boolean }) {
  // fit = used inside Præstationer's grid (the row there follows the cards' own height; whole 16:9 pictures).
  // Three per view = a shorter lessons/time line so the percent stays inside.
  const compact = perView === 3;
  const t = useT().app;
  const tm = t.myCourses;
  const tag = intlTag(useLocale());
  const title = titleProp ?? tm.title;
  const lessonsMin = (n: number, min: number) => format(n === 1 ? tm.lessonsMinOne : tm.lessonsMin, { n, min });
  const row = useRef<HTMLUListElement>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [edge, setEdge] = useState({ start: true, end: courses.length <= perView });
  const onScroll = () => {
    const r = row.current;
    if (r) setEdge({ start: r.scrollLeft < 4, end: r.scrollLeft + r.clientWidth >= r.scrollWidth - 4 });
  };
  const go = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth, behavior: "smooth" });
  // 28 px like the Værktøjer switch below (Marco 2026-12-09: the arrows were too big).
  const arrow = (on: boolean) => `grid size-7 place-items-center rounded-[4px] transition disabled:cursor-default ${on ? "bg-[#141416] text-white hover:bg-[#2a2a2e]" : "border border-[#e6e6e9] bg-pf-white text-[#141416]/40"}`;

  return (
    <section data-tour={tour} aria-label={title} className={fit ? "flex min-h-0 min-w-0 flex-1 flex-col" : "min-w-0"}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">{title}</h2>
        <div className="flex items-center gap-2">
          <Link href={moreHref} className="mr-1 text-[13px] font-semibold text-heading/70 hover:text-heading hover:underline">{t.common.seeAll}</Link>
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label={tm.prev} className={arrow(!edge.start)}><CaretLeftIcon size={12} weight="bold" /></button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label={tm.next} className={arrow(!edge.end)}><CaretRightIcon size={12} weight="bold" /></button>
        </div>
      </div>
      <ul ref={row} onScroll={onScroll} className={`mt-[clamp(8px,1.4vh,14px)] grid snap-x snap-mandatory ${perView === 3 ? "auto-cols-[calc((100%-2rem)/3)]" : "auto-cols-[calc((100%-1rem)/2)]"} grid-flow-col gap-4 overflow-x-auto [scrollbar-width:none] ${fit ? "min-h-0 flex-1" : ""}`}>
        {courses.map((k) => {
          const p = k.total ? Math.round((k.done / k.total) * 100) : 0, done = k.done >= k.total, on = saved.includes(k.slug);
          // frame = border/background/padding (stays sharp), layout = the content's own layout (blurred when locked).
          const card = (frame: string, layout: string, content: ReactNode) =>
            k.veil ? (
              <LaastSloer label={k.veil} name={k.t} className={`h-full ${frame}`} innerClassName={`h-full ${layout}`}>{content}</LaastSloer>
            ) : (
              <Link href={k.locked ? "/forloeb" : k.href} className={`group ${layout} h-full ${frame} transition hover:border-[#141416]/25`}>{content}</Link>
            );
          // Dashboard (fit): picture on top in its own 16:9 shape, so nothing is cut off (Marco 2026-12-10). Otherwise a
          // low card with the picture on the left.
          if (slim && fit) return (
            <li key={k.slug} className="min-h-0 min-w-0 snap-start">
              {card("rounded-[10px] border border-[#ececef] bg-pf-white p-2.5", "flex flex-col gap-2.5", <>
                <span className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-[6px]">{k.felt ?? <Image src={k.img} alt="" fill sizes="420px" className="object-cover" />}</span>
                <span className="flex shrink-0 flex-col gap-1.5 px-0.5">
                  <b className="truncate text-[15.5px] font-semibold">{k.t}</b>
                  <span className="block h-1.5 overflow-hidden rounded-full bg-[#ebebee]"><span className="block h-full rounded-full" style={{ width: `${p}%`, background: BAR }} /></span>
                  <span className="flex items-center gap-2 text-[13px] text-heading/65"><span className="min-w-0 flex-1 truncate">{lessonsMin(k.total, k.min)}</span>{k.locked ? <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-heading/60"><LockSimpleIcon size={12} weight="fill" />{tm.locked}</span> : <b className="shrink-0 text-[13.5px] tabular-nums text-heading">{p}%</b>}</span>
                </span>
              </>)}
            </li>
          );
          if (slim) return (
            <li key={k.slug} className="min-w-0 snap-start">
              {card("rounded-[10px] border border-[#ececef] bg-pf-white p-3", "flex items-center gap-[clamp(12px,1.6vw,20px)]", <>
                <span className="relative aspect-[16/9] w-[clamp(150px,min(20vh,13.5vw),240px)] shrink-0 overflow-hidden rounded-[6px]">{k.felt ?? <Image src={k.img} alt="" fill sizes="200px" className="object-cover" />}</span>
                <span className="flex min-w-0 flex-1 flex-col gap-2 pr-1">
                  <b className="line-clamp-2 text-[clamp(15px,2vh,17px)] leading-snug font-semibold">{k.t}</b>
                  <span className="block h-1.5 overflow-hidden rounded-full bg-[#ebebee]"><span className="block h-full rounded-full" style={{ width: `${p}%`, background: BAR }} /></span>
                  <span className="flex items-center gap-2 text-[13px] text-heading/65"><span className="min-w-0 flex-1 truncate">{lessonsMin(k.total, k.min)}</span>{k.locked ? <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-heading/60"><LockSimpleIcon size={12} weight="fill" />{tm.locked}</span> : <b className="shrink-0 text-[13.5px] tabular-nums text-heading">{p}%</b>}</span>
                </span>
              </>)}
            </li>
          );
          return (
            <li key={k.slug} className={`relative min-w-0 snap-start ${fit ? "min-h-0" : ""}`}>
              {card("rounded-[10px] border border-[#ececef] bg-pf-white p-2.5", "flex flex-col", <>
                <span className={`relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-[6px] ${fit ? "" : "[@media(max-height:760px)]:aspect-[2/1]"}`}>{k.felt ?? <Image src={k.img} alt="" fill sizes="320px" className={`object-cover ${k.locked ? "opacity-60 grayscale" : ""}`} />}</span>
                <span className="mt-2.5 flex shrink-0 items-center gap-2 px-0.5"><b className={`min-w-0 flex-1 truncate font-semibold ${compact ? "text-[14px]" : "text-[15px]"}`}>{k.t}</b>{k.stars > 0 && <span className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold tabular-nums" aria-label={format(tm.stars, { stars: k.stars.toLocaleString(tag) })}>{k.stars.toLocaleString(tag, { minimumFractionDigits: 1 })}<StarIcon size={15} weight="fill" className="text-heading" /></span>}</span>
                <span className="mx-0.5 mt-2 block h-1.5 shrink-0 overflow-hidden rounded-full bg-[#ebebee]"><span className="block h-full rounded-full" style={{ width: `${p}%`, background: BAR }} /></span>
                <span className={`mt-1.5 flex shrink-0 items-center whitespace-nowrap px-0.5 text-heading/70 ${compact ? "gap-2 text-[12px]" : "gap-3 text-[12.5px]"}`}>
                  {compact
                    ? <span className="min-w-0 truncate">{lessonsMin(k.total, k.min)}</span>
                    : <><span className="inline-flex items-center gap-1"><ListChecksIcon size={15} className="shrink-0" />{format(k.total === 1 ? tm.lessonsOne : tm.lessons, { n: k.total })}</span>
                      <span className="inline-flex items-center gap-1"><ClockIcon size={15} className="shrink-0" />{format(t.common.m, { m: k.min })}</span></>}
                  <span className="ml-auto inline-flex items-center gap-1"><b className="text-[13.5px] tabular-nums text-heading">{p}%</b>{done && <CheckIcon size={14} weight="bold" className="text-heading" />}</span>
                </span>
              </>)}
              {/* Heart: save the course (this page only until there is a backend). Outside the link so it doesn't open it. */}
              {!k.veil && <button type="button" onClick={() => setSaved((s) => (on ? s.filter((x) => x !== k.slug) : [...s, k.slug]))} aria-pressed={on} aria-label={format(on ? t.common.unsave : t.common.save, { title: k.t })} className={`absolute right-5 top-5 grid place-items-center rounded-full ${compact ? "size-7" : "size-8"} bg-[#141416]/35 text-white backdrop-blur-sm transition hover:bg-[#141416]/55`}>
                <HeartIcon size={16} weight={on ? "fill" : "bold"} className={on ? "text-heading" : ""} />
              </button>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
