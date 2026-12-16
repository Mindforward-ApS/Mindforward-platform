"use client";

// Weekly learning time beside the Miwa card, above I dag (Marco 2026-12-06, from his reference): title with an info
// tip, a month picker, "4/5 uger" with ‹ › arrows, and one bar per day (Man–Søn). Today (or the week's best day) is
// the orange bar with its time above it; hovering any bar shows that day's time (it only falls back to today when the
// pointer leaves the whole chart, so moving between bars does not flicker, Marco 2026-12-12). Real learning time
// (Marco 2026-12-15): per day the expected minutes of the lessons finished that day; the current month and week are
// today's. With no learning time yet the bars stay at 0 with a short line in the chart.
import { useMemo, useState } from "react";
import { CaretDownIcon, CaretLeftIcon, CaretRightIcon, InfoIcon } from "@phosphor-icons/react";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format, intlTag } from "@/lib/i18n/client";
import { lastMonths, weeksOfMonth } from "@/lib/laeringstid";
import { formatDuration } from "@/components/platform/gamification/names";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const MAX = 60; // minutes at the top of the scale
const TICKS = [0, 15, 30, 45, 60]; // 15 and 45 hide on short screens, where the plot is too low for five labels
const MONTHS = 3; // this month and the two before it

export function Laeringstid({ days, today }: { days: Record<string, number>; today: string }) {
  const t = useT();
  const locale = useLocale();
  const tl = t.app.learningTime;
  const fmt = (m: number) => formatDuration(t, m, true);
  const months = useMemo(() => {
    const name = new Intl.DateTimeFormat(intlTag(locale), { month: "long", year: "numeric", timeZone: "UTC" });
    return lastMonths(today, MONTHS).map(({ year, month }) => {
      const weeks = weeksOfMonth(year, month);
      const label = name.format(new Date(Date.UTC(year, month, 1)));
      return { label: label.charAt(0).toUpperCase() + label.slice(1), weeks };
    });
  }, [today, locale]);
  // The current month opens on the week with today in it; an earlier month on its last week.
  const startWeek = (mo: number) => (mo === 0 ? Math.max(0, months[0]!.weeks.findIndex((w) => w.includes(today))) : months[mo]!.weeks.length - 1);
  const [mo, setMo] = useState(0);
  const month = months[mo]!;
  const [wk, setWk] = useState(() => startWeek(0));
  const [hover, setHover] = useState<number | null>(null);
  // No weeks after today's.
  const lastWk = mo === 0 ? startWeek(0) : month.weeks.length - 1;
  const dates = month.weeks[wk]!;
  const week = dates.map((d) => (d > today ? 0 : days[d] ?? 0));
  const todayIdx = dates.indexOf(today);
  const best = Math.max(...week);
  const focus = todayIdx >= 0 ? todayIdx : best > 0 ? week.indexOf(best) : null;
  const shown = hover ?? focus;
  const total = week.reduce((a, b) => a + b, 0);
  const empty = !Object.values(days).some((m) => m > 0);
  // Same arrows as Mine kurser (Marco 2026-12-09: nothing else is round): 8 px corners, black when you can go that way.
  // Phones: 44 px tap targets for the week arrows (mobile pass 2026-12-16); desktop unchanged.
  const arrow = (on: boolean) => `grid size-5 max-lg:size-11 max-lg:rounded-[8px] place-items-center rounded-[4px] transition disabled:cursor-default ${on ? "bg-[#141416] text-white hover:bg-[#2a2a2e]" : "border border-[#e6e6e9] bg-pf-white text-[#141416]/40"}`;

  return (
    <section data-tour="laeringstid" aria-label={tl.aria} className="flex h-full min-h-[150px] min-w-0 flex-col rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-[clamp(10px,1.6vh,16px)]">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-1.5 text-[16px] font-semibold tracking-[-0.01em]">
          {tl.title}
          <span className="group relative inline-flex">
            <InfoIcon size={15} className="text-heading/45" aria-hidden />
            <span className="sr-only">{tl.about}</span>
            <span role="tooltip" className="pointer-events-none absolute left-1/2 top-[calc(100%+6px)] z-20 w-[200px] -translate-x-1/2 rounded-[8px] bg-[#141416] px-2.5 py-1.5 text-[11.5px] font-normal leading-snug text-white opacity-0 transition group-hover:opacity-100">{tl.tip}</span>
          </span>
        </h2>
        <label className="relative inline-flex h-7 items-center rounded-[8px] border border-[#e6e6e9] pl-2.5 pr-7 text-[12px] font-medium max-lg:h-11 max-lg:text-[14px]">
          <span className="sr-only">{tl.pickMonth}</span>
          {month.label}
          <CaretDownIcon size={12} className="pointer-events-none absolute right-2" />
          <select value={mo} onChange={(e) => { const n = Number(e.target.value); setMo(n); setWk(startWeek(n)); setHover(null); }} className="absolute inset-0 cursor-pointer opacity-0">
            {months.map((m, i) => <option key={i} value={i}>{m.label}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-[clamp(4px,1vh,10px)] flex items-center justify-between">
        <p className="text-[13px] font-semibold max-lg:text-[15px]">{format(tl.weeks, { n: wk + 1, total: month.weeks.length })} <span className="font-normal text-heading/55">{format(tl.total, { time: fmt(total) })}</span></p>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setWk((w) => w - 1)} disabled={wk === 0} aria-label={tl.prevWeek} className={arrow(wk > 0)}><CaretLeftIcon size={10} weight="bold" /></button>
          <button type="button" onClick={() => setWk((w) => w + 1)} disabled={wk >= lastWk} aria-label={tl.nextWeek} className={arrow(wk < lastWk)}><CaretRightIcon size={10} weight="bold" /></button>
        </div>
      </div>

      {/* Chart: recessive grid + y labels on the left, one bar per day; the plot takes whatever height is left. */}
      <div className="mt-[clamp(4px,1vh,10px)] flex min-h-0 flex-1 gap-2">
        <div className="flex w-10 shrink-0 flex-col text-[10.5px] text-heading/45" aria-hidden>
          <div className="relative min-h-0 flex-1">
            {TICKS.map((v) => <span key={v} className={`absolute right-0 translate-y-1/2 tabular-nums ${v % 30 ? "[@media(max-height:800px)]:hidden" : ""}`} style={{ bottom: `${(v / MAX) * 100}%` }}>{format(t.app.common.m, { m: v })}</span>)}
          </div>
          <div className="mt-1 h-4" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="relative min-h-0 flex-1">
            {TICKS.map((v) => <span key={v} aria-hidden className={`absolute inset-x-0 border-t border-dashed border-[#141416]/[0.08] ${v % 30 ? "[@media(max-height:800px)]:hidden" : ""}`} style={{ bottom: `${(v / MAX) * 100}%` }} />)}
            {empty && <p className="absolute inset-x-0 top-1/2 z-10 mx-auto max-w-[260px] -translate-y-1/2 px-2 text-center text-[12px] leading-snug text-heading/60 max-lg:text-[14px]">{tl.empty}</p>}
            <ul className="absolute inset-0 flex items-end justify-between gap-[6%]" aria-label={tl.perDay} onMouseLeave={() => setHover(null)}>
              {week.map((m, d) => {
                const on = d === shown;
                return (
                  <li key={d} className="relative flex h-full flex-1 items-end justify-center" onMouseEnter={() => setHover(d)}>
                    <span className="sr-only">{t.app.common.days[d as 0]}: {fmt(m)}</span>
                    {on && !empty && <span className="absolute z-10 whitespace-nowrap rounded-[6px] bg-[#141416] px-1.5 py-0.5 text-[11px] font-semibold text-white" style={{ bottom: `calc(${Math.min(m, MAX) / MAX * 100}% + 6px)` }}>{fmt(m)}</span>}
                    <span className="block w-full max-w-[22px] rounded-t-[4px] transition-[height] duration-300" style={{ height: m ? `${Math.max((Math.min(m, MAX) / MAX) * 100, 3)}%` : "2px", background: on ? ORANGE : "var(--lt-bar, #e9e7ec)" }} />
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="mt-1 flex h-4 items-center justify-between gap-[6%] text-[10.5px] text-heading/55" aria-hidden>
            {t.app.common.days.map((d, i) => <span key={d} className={`flex-1 text-center ${i === shown ? "font-semibold text-heading" : ""}`}>{d}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
