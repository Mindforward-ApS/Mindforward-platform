// Real learning time and "what's next" for the dashboard (Marco 2026-12-15: no example data for test users).
// Pure rules, no server imports: learning time per day = the sum of the expected minutes of the lessons the learner
// finished that day (Danish time). Skipped modules and exams are not learning time.

export const LEARNING_TZ = "Europe/Copenhagen";

/** "2026-12-15" for the calendar day of `d` in Danish time. */
export function localDay(d: Date, timeZone = LEARNING_TZ): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** Minutes per day ("2026-12-15" → 17) from finished items. Items without a known lesson (skip:, eksamen:) are ignored. */
export function minutesByDay(items: readonly { itemId: string; completedAt: Date }[], minutesById: Readonly<Record<string, number>>, timeZone = LEARNING_TZ): Record<string, number> {
  const out: Record<string, number> = {};
  for (const { itemId, completedAt } of items) {
    const m = minutesById[itemId];
    if (!m) continue;
    const day = localDay(completedAt, timeZone);
    out[day] = (out[day] ?? 0) + m;
  }
  return out;
}

// ── Calendar helpers on "YYYY-MM-DD" strings (UTC arithmetic, so no time zone or DST surprises) ──────────────────
const parse = (day: string) => { const [y, m, d] = day.split("-").map(Number); return new Date(Date.UTC(y!, m! - 1, d!)); };
const iso = (d: Date) => d.toISOString().slice(0, 10);
export const addDays = (day: string, n: number) => { const d = parse(day); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
/** Monday of the week the day is in. */
export const mondayOf = (day: string) => addDays(day, -((parse(day).getUTCDay() + 6) % 7));

/** The weeks (Monday–Sunday, 7 days each) that touch the month of `day`, oldest first. */
export function weeksOfMonth(year: number, month: number): string[][] {
  const first = iso(new Date(Date.UTC(year, month, 1)));
  const last = iso(new Date(Date.UTC(year, month + 1, 0)));
  const weeks: string[][] = [];
  for (let mon = mondayOf(first); mon <= last; mon = addDays(mon, 7)) weeks.push(Array.from({ length: 7 }, (_, i) => addDays(mon, i)));
  return weeks;
}

/** The month of `today` and the `count - 1` months before it, newest first: { year, month (0–11) }. */
export function lastMonths(today: string, count: number): { year: number; month: number }[] {
  const d = parse(today);
  return Array.from({ length: count }, (_, i) => {
    const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - i, 1));
    return { year: x.getUTCFullYear(), month: x.getUTCMonth() };
  });
}

/** Total minutes in the 7 days of the week that `today` is in (Monday–Sunday). */
export function weekMinutes(days: Readonly<Record<string, number>>, today: string): number {
  const mon = mondayOf(today);
  return Array.from({ length: 7 }, (_, i) => days[addDays(mon, i)] ?? 0).reduce((a, b) => a + b, 0);
}
