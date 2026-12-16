import { localDay } from "@/server/gamification/badge-rules";

// Weeks for the AI-adoption measure (Marco 2026-12-10): a week starts Monday in Copenhagen time and is stored as
// "YYYY-MM-DD". Pure helpers, so they can be tested without a database.

export type Usage = "OFTEN" | "ONCE" | "NOT_YET";

const DAY = 86_400_000;

/** The Monday of the week `at` falls in, Copenhagen time. */
export function weekStartOf(at: Date): string {
  const day = localDay(at);
  const d = new Date(`${day}T00:00:00Z`);
  const back = (d.getUTCDay() + 6) % 7; // Monday = 0
  return new Date(d.getTime() - back * DAY).toISOString().slice(0, 10);
}

/** The last `n` weeks, newest first. */
export function lastWeeks(now: Date, n: number): string[] {
  const first = new Date(`${weekStartOf(now)}T00:00:00Z`).getTime();
  return Array.from({ length: n }, (_, i) => new Date(first - i * 7 * DAY).toISOString().slice(0, 10));
}

/** How many of `weeks` the person said they used AI. */
export function weeksUsed(answers: { weekStart: string; usage: Usage }[], weeks: string[]): number {
  const set = new Set(weeks);
  return answers.filter((a) => set.has(a.weekStart) && a.usage !== "NOT_YET").length;
}

/** This week's answers from the stored check-ins (any week's rows may be passed; only `weekStart` counts). A new week
 *  has no row yet, so the check-in starts again from the first question. */
export function weekAnswers(
  rows: { weekStart: string; usage: Usage; applied: "YES" | "SOME" | "NO" | null; learnedNew: "MANY" | "ONE" | "NONE" | null; note: string | null }[],
  weekStart: string,
): { thisWeek: Usage | null; applied: "YES" | "SOME" | "NO" | null; learnedNew: "MANY" | "ONE" | "NONE" | null; hasNote: boolean } {
  const r = rows.find((a) => a.weekStart === weekStart);
  return { thisWeek: r?.usage ?? null, applied: r?.applied ?? null, learnedNew: r?.learnedNew ?? null, hasNote: Boolean(r?.note) };
}
