"use client";

// Calendar for the profile panel (Marco 2026-11-30): a normal month view, today in coral, the picked day dark,
// arrows step a month.
import { useState } from "react";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { intlTag } from "@/lib/i18n";

const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a: Date, b: Date) => a.toDateString() === b.toDateString();

export function UgeKalender() {
  const t = useT().app;
  const WD = t.common.daysShort;
  const tag = intlTag(useLocale());
  const now = day(new Date());
  const [picked, setPicked] = useState(now);
  const month = true;
  const mon = new Date(picked); mon.setDate(picked.getDate() - ((picked.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); return d; });
  const m0 = new Date(picked.getFullYear(), picked.getMonth(), 1);
  const first = (m0.getDay() + 6) % 7, len = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate();
  const shift = (n: number) => { const d = new Date(picked); if (month) d.setMonth(d.getMonth() + n, 1); else d.setDate(d.getDate() + n * 7); setPicked(d); };
  const cell = (d: Date) => {
    const t = same(d, now), s = same(d, picked);
    return `grid place-items-center rounded-[10px] font-semibold transition ${t ? "bg-[linear-gradient(180deg,#FFC542_0%,#FF7A2F_50%,#EC333B_100%)] text-white" : s ? "bg-[#201613] text-white" : "text-[#141416] hover:bg-[#f0f0f2]"}`;
  };
  return (
    <section className="w-full px-6">
      <div className="flex items-center justify-between">
        <b className="text-[15px] font-semibold capitalize text-[#141416]">{picked.toLocaleDateString(tag, { month: "long", year: "numeric" })}</b>
        <div className="flex items-center gap-0.5">
                    <button type="button" aria-label={t.common.previous} onClick={() => shift(-1)} className="grid size-7 place-items-center rounded-full text-[#141416]/55 hover:bg-[#f0f0f2]"><CaretLeftIcon size={13} weight="bold" /></button>
          <button type="button" aria-label={t.common.next} onClick={() => shift(1)} className="grid size-7 place-items-center rounded-full text-[#141416]/55 hover:bg-[#f0f0f2]"><CaretRightIcon size={13} weight="bold" /></button>
        </div>
      </div>
      {month ? (
        <>
          <div className="mt-2 grid grid-cols-7 text-center text-[11px] font-medium text-[#141416]/45">{WD.map((w) => <span key={w}>{w}</span>)}</div>
          <div className="mt-1 grid grid-cols-7 gap-y-0.5">
            {Array.from({ length: Math.ceil((first + len) / 7) * 7 }, (_, i) => {
              const n = i - first + 1;
              if (n < 1 || n > len) return <span key={i} />;
              const d = new Date(m0.getFullYear(), m0.getMonth(), n);
              return <button key={i} type="button" onClick={() => setPicked(d)} className={`mx-auto size-7 !rounded-full text-[13px] ${cell(d)}`}>{n}</button>;
            })}
          </div>
        </>
      ) : (
        <div className="mt-2.5 grid grid-cols-7 gap-1">
          {week.map((d, i) => (
            <button key={i} type="button" onClick={() => setPicked(d)} className={`flex flex-col gap-1 py-2.5 ${cell(d)}`}>
              <span className={`text-[11px] font-medium ${same(d, now) || same(d, picked) ? "text-white/80" : "text-[#141416]/45"}`}>{WD[i]}</span>
              <span className="text-[17px] leading-none">{d.getDate()}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

// The 3 most important things today (Marco 2026-11-30), under the calendar. Texts: t.app.dayPanel.exampleToday.
const TODAY = ["/modul/core-aiact-01", "/sandkasse", "/beskeder"];
export function VigtigstIDag() {
  const td = useT().app.dayPanel;
  return (
    <section className="w-full px-6">
      <div className="flex items-baseline justify-between">
        <b className="text-[15px] font-semibold text-[#141416]">{td.topToday}</b>
        
      </div>
      <ol className="mt-2.5 flex flex-col gap-1.5">
        {TODAY.map((href, k) => {
          const x = { ...td.exampleToday[k as 0], href };
          const ok = false;
          return (
            <li key={x.t} className="flex items-center gap-3 rounded-[10px] bg-white px-3 py-2 shadow-[0_6px_14px_-6px_rgba(32,22,19,.3),0_0_0_1px_rgba(32,22,19,.06)]">
              <a href={x.href} className="min-w-0 flex-1 leading-tight">
                <span className={`block truncate text-[13px] font-semibold ${ok ? "text-[#141416]/45 line-through" : "text-[#141416]"}`}>{x.t}</span>
                <span className="text-[11.5px] text-[#141416]/50">{x.m}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
