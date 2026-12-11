"use client";

// Timesparer (spec 4): "Du har sparet 6 t 20 min denne måned" + "svarer til X arbejdsdage" (7,5 t pr. dag).
// The number counts up when it changes (not in calm mode). Source: mission check-ins.
import { useEffect, useRef, useState } from "react";
import { HourglassIcon } from "@phosphor-icons/react";
import { useCalm } from "./store";
import { ACCENT_TEXT } from "./tokens";

const WORKDAY_MINUTES = 450;

export function formatMinutes(m: number): string {
  const h = Math.floor(m / 60), r = m % 60;
  if (h === 0) return `${r} min`;
  return r ? `${h} t ${r} min` : `${h} t`;
}
export const workdays = (m: number) => (Math.round((m / WORKDAY_MINUTES) * 10) / 10).toLocaleString("da-DK");

export function useCountUp(to: number, calm: boolean, start?: number) {
  const [n, setN] = useState(start ?? to);
  const from = useRef(start ?? to);
  useEffect(() => {
    if (calm || from.current === to) {
      from.current = to;
      return;
    }
    const start = from.current, t0 = performance.now(), ms = 900;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setN(Math.round(start + (to - start) * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
      else from.current = to;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, calm]);
  return calm ? to : n;
}

/** `from`: count up from this value on mount (a new registration just came in). */
export function TimeSaver({ minutes, from, compact = false }: { minutes: number; from?: number; compact?: boolean }) {
  const calm = useCalm();
  const n = useCountUp(minutes, calm, from);
  return (
    <div className="flex items-center gap-3" data-testid="timesparer">
      <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[#f4f4f6]" aria-hidden><HourglassIcon size={20} weight="fill" style={{ color: ACCENT_TEXT }} /></span>
      <div className="min-w-0 leading-tight">
        <p className={compact ? "text-[13.5px]" : "text-[14.5px]"}>
          Du har sparet <b className="text-[18px] font-extrabold tabular-nums" aria-hidden>{formatMinutes(n)}</b>
          <span className="sr-only">{formatMinutes(minutes)}</span> denne måned
        </p>
        <p className="mt-0.5 text-[12.5px] text-heading/70">svarer til {workdays(minutes)} arbejdsdage</p>
      </div>
    </div>
  );
}
