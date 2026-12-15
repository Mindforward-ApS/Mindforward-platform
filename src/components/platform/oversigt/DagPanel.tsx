"use client";

// Right column on Oversigt (Marco 2026-11-30): icons at the top, the profile with a ring that fills as today's tasks
// get done, a month calendar with today marked, and under it the 3–5 most important things for the chosen day.
// Only today has tasks (real next lesson / module / feedback plus example items marked "Eksempeldata").
import Link from "next/link";
import { useState } from "react";
import { BellIcon, CaretLeftIcon, CaretRightIcon, ChatCircleIcon, CheckIcon, DotsThreeIcon } from "@phosphor-icons/react";
import { Demo } from "@/components/platform/ui";
import { MiniMiwa } from "./MiniMiwa";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format, intlTag } from "@/lib/i18n";

export interface DagTask {
  id: string;
  title: string;
  meta: string;
  href: string;
  demo?: boolean;
}


function Ring({ pct, initials, photo }: { pct: number; initials: string; photo: string | null }) {
  const r = 60, c = 2 * Math.PI * r;
  return (
    <div className="relative size-[136px] [@media(max-height:860px)]:size-[100px]">
      <svg viewBox="0 0 136 136" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="68" cy="68" r={r} fill="none" stroke="var(--pf-f3eeeb)" strokeWidth="7" />
        <circle cx="68" cy="68" r={r} fill="none" stroke="var(--coral)" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} className="transition-[stroke-dashoffset] duration-500" />
      </svg>
      {photo ? <img src={photo} alt="" className="absolute inset-[11%] size-[78%] rounded-full object-cover" /> : <span className="absolute inset-[11%] grid place-items-center rounded-full bg-[var(--ink)] text-[30px] [@media(max-height:860px)]:text-[24px] font-semibold text-pf-white">{initials}</span>}
      <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-pf-white px-2 py-0.5 text-[11px] font-semibold text-[var(--coral)] shadow-[0_2px_6px_rgba(0,0,0,.08)]">{pct}%</span>
    </div>
  );
}

export function DagPanel({ greeting, initials, photo, tasks }: { greeting: string; initials: string; photo: string | null; tasks: DagTask[] }) {
  const t = useT().app;
  const td = t.dayPanel;
  const WD = t.common.daysShort;
  const tag = intlTag(useLocale());
  const now = new Date();
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const same = (x: Date, y: Date) => x.toDateString() === y.toDateString();
  const [picked, setPicked] = useState(day(now));
  const [showMonth, setShowMonth] = useState(false);
  const [done, setDone] = useState<string[]>([]);

  const onToday = same(picked, now);
  // Week strip: Monday–Sunday around the picked day. The full month opens with "Se måned".
  const monday = new Date(picked); monday.setDate(picked.getDate() - ((picked.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(monday); d.setDate(monday.getDate() + i); return d; });
  const month = new Date(picked.getFullYear(), picked.getMonth(), 1);
  const first = (month.getDay() + 6) % 7, len = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const pct = tasks.length ? Math.round((done.length / tasks.length) * 100) : 0;
  const shift = (days: number) => { const d = new Date(picked); d.setDate(d.getDate() + days); setPicked(d); };
  const shiftMonth = (n: number) => setPicked(new Date(picked.getFullYear(), picked.getMonth() + n, 1));
  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  return (
    <>
      {/* Icons sit outside the panel, just left of it on the search row (Marco 2026-11-30). */}
      <div className="hidden justify-end gap-2 xl:fixed xl:right-[324px] xl:top-[14px] xl:z-30 xl:flex">
        <Link href="/beskeder" aria-label={td.notifications} className="relative grid size-9 place-items-center rounded-[4px] bg-pf-white text-heading shadow-[0_1px_2px_rgba(32,22,19,.05)] hover:bg-[var(--pf-f3eeeb)]">
          <BellIcon size={17} /><span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[var(--coral)] ring-2 ring-pf-white" />
        </Link>
        <Link href="/beskeder" aria-label={td.messages} className="grid size-9 place-items-center rounded-full bg-pf-white text-heading shadow-[0_1px_2px_rgba(32,22,19,.05)] hover:bg-[var(--pf-f3eeeb)]"><ChatCircleIcon size={17} /></Link>
        <Link href="/konto" aria-label={td.more} className="grid size-9 place-items-center rounded-full bg-pf-white text-heading shadow-[0_1px_2px_rgba(32,22,19,.05)] hover:bg-[var(--pf-f3eeeb)]"><DotsThreeIcon size={18} weight="bold" /></Link>
      </div>
    {/* On wide screens the panel runs the full window height along the right edge, with square corners (Marco 2026-11-30). */}
    <aside className="flex min-h-0 flex-col gap-4 [@media(max-height:860px)]:gap-3 rounded-[10px] bg-pf-white px-[18px] pb-4 pt-3.5 xl:fixed xl:inset-y-0 xl:right-0 xl:z-30 xl:w-[312px] xl:overflow-hidden xl:rounded-none xl:pt-6">

      <div className="flex flex-col items-center text-center">
        <Ring pct={pct} initials={initials} photo={photo} />
        <h3 className="mt-3.5 text-[17px] font-semibold tracking-[-0.01em] text-heading">{greeting}</h3>
      </div>

      <div className="border-t border-[var(--pf-f3eeeb)] pt-3.5">
        <div className="flex items-center justify-between">
          <strong className="text-[15px] font-semibold capitalize text-heading">{picked.toLocaleDateString(tag, { month: "long", year: "numeric" })}</strong>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setShowMonth(!showMonth)} aria-expanded={showMonth} className="mr-1 rounded-[8px] px-2 py-1 text-[11.5px] font-semibold text-[var(--coral)] hover:bg-[var(--pf-f3eeeb)]">{showMonth ? td.seeWeek : td.seeMonth}</button>
            <button type="button" aria-label={showMonth ? td.prevMonth : td.prevWeek} onClick={() => (showMonth ? shiftMonth(-1) : shift(-7))} className="grid size-7 place-items-center rounded-full text-pf-muted hover:bg-[var(--pf-f3eeeb)] hover:text-heading"><CaretLeftIcon size={13} weight="bold" /></button>
            <button type="button" aria-label={showMonth ? td.nextMonth : td.nextWeek} onClick={() => (showMonth ? shiftMonth(1) : shift(7))} className="grid size-7 place-items-center rounded-full text-pf-muted hover:bg-[var(--pf-f3eeeb)] hover:text-heading"><CaretRightIcon size={13} weight="bold" /></button>
          </div>
        </div>
        {showMonth ? (
          <>
            <div className="mt-2 grid grid-cols-7 text-center text-[10.5px] font-medium text-pf-muted">{WD.map((d) => <span key={d}>{d}</span>)}</div>
            <div className="mt-1 grid grid-cols-7 gap-y-0.5 text-center">
              {Array.from({ length: Math.ceil((first + len) / 7) * 7 }, (_, i) => {
                const n = i - first + 1;
                if (n < 1 || n > len) return <span key={i} />;
                const d = new Date(month.getFullYear(), month.getMonth(), n), today = same(d, now), sel = same(d, picked);
                return (
                  <button key={i} type="button" onClick={() => { setPicked(d); setShowMonth(false); }} aria-pressed={sel} aria-label={`${format(td.dayLabel, { day: n, month: d.toLocaleDateString(tag, { month: "long" }) })}${today ? td.today : ""}`}
                    className={`mx-auto grid size-8 place-items-center rounded-full text-[12.5px] font-medium transition ${today ? "bg-[var(--coral)] font-semibold text-pf-white" : sel ? "bg-[var(--ink)] text-pf-white" : "text-heading hover:bg-[var(--pf-f3eeeb)]"}`}>{n}</button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="mt-2.5 grid grid-cols-7 gap-1">
            {week.map((d, i) => {
              const today = same(d, now), sel = same(d, picked);
              return (
                <button key={i} type="button" onClick={() => setPicked(d)} aria-pressed={sel} aria-label={`${d.toLocaleDateString(tag, { weekday: "long", day: "numeric", month: "long" })}${today ? td.today : ""}`}
                  className={`flex flex-col items-center gap-1 rounded-[10px] py-3 transition ${today ? "bg-[var(--coral)] text-pf-white" : sel ? "bg-[var(--ink)] text-pf-white" : "text-heading hover:bg-[var(--pf-f3eeeb)]"}`}>
                  <span className={`text-[12px] font-medium ${today || sel ? "text-pf-white/80" : "text-pf-muted"}`}>{WD[i]}</span>
                  <span className="text-[18px] font-semibold leading-none">{d.getDate()}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex min-h-0 shrink-0 flex-col border-t border-[var(--pf-f3eeeb)] pt-3.5">
        <div className="flex items-center justify-between">
          <strong className="text-[13.5px] font-semibold text-heading">{onToday ? td.topToday : td.pickedDay}</strong>
          {onToday && <span className="text-[11.5px] text-pf-muted">{format(td.doneCount, { done: done.length, total: tasks.length })}</span>}
        </div>
        {onToday ? (
          <ol className="mt-2 flex min-h-0 flex-col gap-1.5 overflow-hidden">
            {tasks.map((task, i) => {
              const ok = done.includes(task.id);
              return (
                <li key={task.id} className="flex items-center gap-2.5 rounded-[10px] bg-[var(--pf-f7f2ee)] px-2.5 py-2">
                  <button type="button" onClick={() => toggle(task.id)} aria-pressed={ok} aria-label={format(ok ? td.markUndone : td.markDone, { title: task.title })}
                    className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${ok ? "bg-[var(--coral)] text-pf-white" : "bg-pf-white text-pf-muted ring-1 ring-[var(--pf-ebe4e0)]"}`}>
                    {ok ? <CheckIcon size={12} weight="bold" /> : i + 1}
                  </button>
                  <Link href={task.href} className="min-w-0 flex-1 leading-tight">
                    <span className={`block truncate text-[12.5px] font-semibold ${ok ? "text-pf-muted line-through" : "text-heading"}`}>{task.title}</span>
                    <span className="flex items-center gap-1.5 text-[11px] text-pf-muted">{task.meta}{task.demo && <Demo />}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="mt-2 rounded-[10px] bg-[var(--pf-f7f2ee)] px-3 py-3 text-[12px] text-pf-muted">{td.noTasks}</p>
        )}
      </div>
      <MiniMiwa />
    </aside>
    </>
  );
}
