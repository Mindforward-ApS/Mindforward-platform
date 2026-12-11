"use client";

// Weekly learning time beside the Miwa card, above I dag (Marco 2026-12-06, from his reference): title with an info
// tip, a month picker, "4/4 uger" with ‹ › arrows, and one bar per day (Man–Søn). Today (or the week's best day) is
// the orange bar with its time above it; hovering any bar shows that day's time (it only falls back to today when the
// pointer leaves the whole chart, so moving between bars does not flicker, Marco 2026-12-12). Example minutes until real
// learning time is tracked.
import { useState } from "react";
import { CaretDownIcon, CaretLeftIcon, CaretRightIcon, InfoIcon } from "@phosphor-icons/react";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const DAYS = ["Man", "Tir", "Ons", "Tor", "Fre", "Lør", "Søn"];
const MAX = 60; // minutes at the top of the scale
const TICKS = [0, 15, 30, 45, 60]; // 15 and 45 hide on short screens, where the plot is too low for five labels

// Example minutes per day, 4 weeks per month; the last week of December is the current one (today = Sunday).
const MONTHS: { label: string; weeks: number[][]; today?: number }[] = [
  { label: "December 2026", weeks: [[12, 20, 0, 34, 18, 0, 8], [25, 14, 30, 10, 22, 5, 0], [18, 32, 12, 41, 15, 0, 10], [22, 10, 28, 15, 34, 9, 27]], today: 6 },
  { label: "November 2026", weeks: [[8, 0, 15, 22, 10, 0, 0], [14, 18, 0, 25, 12, 6, 0], [20, 12, 26, 9, 30, 0, 4], [16, 28, 10, 35, 14, 0, 12]] },
  { label: "Oktober 2026", weeks: [[0, 10, 6, 12, 0, 0, 0], [9, 0, 14, 10, 8, 0, 0], [12, 15, 0, 18, 10, 0, 5], [10, 20, 12, 0, 16, 4, 0]] },
];

const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} t ${String(m % 60).padStart(2, "0")} min` : `${m} min`);

export function Laeringstid() {
  const [mo, setMo] = useState(0);
  const month = MONTHS[mo];
  const [wk, setWk] = useState(month.weeks.length - 1);
  const [hover, setHover] = useState<number | null>(null);
  const week = month.weeks[wk];
  const isNow = mo === 0 && wk === month.weeks.length - 1;
  const focus = isNow && month.today !== undefined ? month.today : week.indexOf(Math.max(...week));
  const shown = hover ?? focus;
  const total = week.reduce((a, b) => a + b, 0);
  // Same arrows as Mine kurser (Marco 2026-12-09: nothing else is round): 8 px corners, black when you can go that way.
  const arrow = (on: boolean) => `grid size-5 place-items-center rounded-[4px] transition disabled:cursor-default ${on ? "bg-[#141416] text-white hover:bg-[#2a2a2e]" : "border border-[#e6e6e9] bg-pf-white text-[#141416]/40"}`;

  return (
    <section data-tour="laeringstid" aria-label="Læringstid pr. uge" className="flex h-full min-h-[150px] min-w-0 flex-col rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-[clamp(10px,1.6vh,16px)]">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-1.5 text-[16px] font-semibold tracking-[-0.01em]">
          Læringstid
          <span className="group relative inline-flex">
            <InfoIcon size={15} className="text-heading/45" aria-hidden />
            <span className="sr-only">Om læringstid</span>
            <span role="tooltip" className="pointer-events-none absolute left-1/2 top-[calc(100%+6px)] z-20 w-[200px] -translate-x-1/2 rounded-[8px] bg-[#141416] px-2.5 py-1.5 text-[11.5px] font-normal leading-snug text-white opacity-0 transition group-hover:opacity-100">Tid brugt på lektioner og øvelser. Eksempeltal indtil videre.</span>
          </span>
        </h2>
        <label className="relative inline-flex h-7 items-center rounded-[8px] border border-[#e6e6e9] pl-2.5 pr-7 text-[12px] font-medium">
          <span className="sr-only">Vælg måned</span>
          {month.label}
          <CaretDownIcon size={12} className="pointer-events-none absolute right-2" />
          <select value={mo} onChange={(e) => { const n = Number(e.target.value); setMo(n); setWk(MONTHS[n].weeks.length - 1); }} className="absolute inset-0 cursor-pointer opacity-0">
            {MONTHS.map((m, i) => <option key={m.label} value={i}>{m.label}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-[clamp(4px,1vh,10px)] flex items-center justify-between">
        <p className="text-[13px] font-semibold">{wk + 1}/{month.weeks.length} uger <span className="font-normal text-heading/55">· {fmt(total)} i alt</span></p>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setWk((w) => w - 1)} disabled={wk === 0} aria-label="Forrige uge" className={arrow(wk > 0)}><CaretLeftIcon size={10} weight="bold" /></button>
          <button type="button" onClick={() => setWk((w) => w + 1)} disabled={wk === month.weeks.length - 1} aria-label="Næste uge" className={arrow(wk < month.weeks.length - 1)}><CaretRightIcon size={10} weight="bold" /></button>
        </div>
      </div>

      {/* Chart: recessive grid + y labels on the left, one bar per day; the plot takes whatever height is left. */}
      <div className="mt-[clamp(4px,1vh,10px)] flex min-h-0 flex-1 gap-2">
        <div className="flex w-10 shrink-0 flex-col text-[10.5px] text-heading/45" aria-hidden>
          <div className="relative min-h-0 flex-1">
            {TICKS.map((t) => <span key={t} className={`absolute right-0 translate-y-1/2 tabular-nums ${t % 30 ? "[@media(max-height:800px)]:hidden" : ""}`} style={{ bottom: `${(t / MAX) * 100}%` }}>{t} min</span>)}
          </div>
          <div className="mt-1 h-4" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="relative min-h-0 flex-1">
            {TICKS.map((t) => <span key={t} aria-hidden className={`absolute inset-x-0 border-t border-dashed border-[#141416]/[0.08] ${t % 30 ? "[@media(max-height:800px)]:hidden" : ""}`} style={{ bottom: `${(t / MAX) * 100}%` }} />)}
            <ul className="absolute inset-0 flex items-end justify-between gap-[6%]" aria-label="Minutter pr. dag" onMouseLeave={() => setHover(null)}>
              {week.map((m, d) => {
                const on = d === shown;
                return (
                  <li key={d} className="relative flex h-full flex-1 items-end justify-center" onMouseEnter={() => setHover(d)}>
                    <span className="sr-only">{DAYS[d]}: {fmt(m)}</span>
                    {on && <span className="absolute z-10 whitespace-nowrap rounded-[6px] bg-[#141416] px-1.5 py-0.5 text-[11px] font-semibold text-white" style={{ bottom: `calc(${Math.min(m, MAX) / MAX * 100}% + 6px)` }}>{fmt(m)}</span>}
                    <span className="block w-full max-w-[22px] rounded-t-[4px] transition-[height] duration-300" style={{ height: m ? `${Math.max((Math.min(m, MAX) / MAX) * 100, 3)}%` : "2px", background: on ? ORANGE : "var(--lt-bar, #e9e7ec)" }} />
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="mt-1 flex h-4 items-center justify-between gap-[6%] text-[10.5px] text-heading/55" aria-hidden>
            {DAYS.map((d, i) => <span key={d} className={`flex-1 text-center ${i === shown ? "font-semibold text-heading" : ""}`}>{d}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
