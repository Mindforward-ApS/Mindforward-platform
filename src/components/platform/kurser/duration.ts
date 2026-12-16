import { format, type Messages } from "@/lib/i18n/client";

/** "45 min", "2 t", "1 t 20 min" in the learner's language ("1 h 20 min" in English). */
export function duration(t: Messages, min: number): string {
  const c = t.learn.common;
  if (min < 60) return format(c.minutes, { n: min });
  return min % 60 ? format(c.hoursMinutes, { h: Math.floor(min / 60), m: min % 60 }) : format(c.hours, { h: Math.floor(min / 60) });
}
