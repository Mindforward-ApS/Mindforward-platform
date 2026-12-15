"use client";

// Timesparer (spec 4): "Du har sparet 6 t 20 min denne måned" + "svarer til X arbejdsdage" (7,5 t pr. dag).
// The number counts up when it changes (not in calm mode). Source: mission check-ins.
import { useEffect, useRef, useState } from "react";
import { HourglassIcon } from "@phosphor-icons/react";
import { useCalm } from "./store";
import { ACCENT_TEXT } from "./tokens";
import { formatDuration } from "./names";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format, getMessages, intlTag, type Locale, type Messages } from "@/lib/i18n";

const WORKDAY_MINUTES = 450;

/** "6 t 20 min" (Danish by default) or "6 h 20 min" with the English dictionary. */
export function formatMinutes(m: number, t: Messages = getMessages("da")): string {
  return formatDuration(t, m);
}
export const workdays = (m: number, locale: Locale = "da") => (Math.round((m / WORKDAY_MINUTES) * 10) / 10).toLocaleString(intlTag(locale));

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
  const t = useT();
  const ts = t.app.timeSaver;
  const locale = useLocale();
  const n = useCountUp(minutes, calm, from);
  return (
    <div className="flex items-center gap-3" data-testid="timesparer">
      <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[#f4f4f6]" aria-hidden><HourglassIcon size={20} weight="fill" style={{ color: ACCENT_TEXT }} /></span>
      <div className="min-w-0 leading-tight">
        <p className={compact ? "text-[13.5px]" : "text-[14.5px]"}>
          {ts.before}<b className="text-[18px] font-extrabold tabular-nums" aria-hidden>{formatMinutes(n, t)}</b>
          <span className="sr-only">{formatMinutes(minutes, t)}</span>{ts.after}
        </p>
        <p className="mt-0.5 text-[12.5px] text-heading/70">{format(ts.workdays, { n: workdays(minutes, locale) })}</p>
      </div>
    </div>
  );
}
