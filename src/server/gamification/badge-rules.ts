import { AI_ACT_MODULES, COMEBACK_GAP_DAYS, levelFor, TOPIC_MODULES } from "./config";

// Badge rules (spec 5.1): one entry per active badge id. A new badge = one rule here + one row in catalog.ts.
// Rules are pure: they read facts through the FactSource interface, so they are unit-tested with a fake.

export const EVENT_TYPES = [
  "LESSON_COMPLETED",
  "QUIZ_PASSED",
  "MODULE_COMPLETED",
  "COURSE_COMPLETED",
  "PRACTICE_SENT",
  "PRACTICE_PASSED",
  "CONNECTOR_ADDED",
  "AUTOMATION_BUILT",
  "MISSION_COMPLETED",
  "TIME_SAVED",
  "TUTOR_QUESTION",
  "ONBOARDING_DONE",
  "REVIEW_ANSWERED",
  "CERTIFICATE_EARNED",
  "LOGIN",
] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export interface GamEvent {
  type: EventType;
  payload: Record<string, unknown>;
}

/** What rules may ask about a learner. Implemented with Prisma (store.ts) and in memory (tests). */
export interface FactSource {
  countEvents(type: EventType, match?: { key: string; value: string | boolean }): Promise<number>;
  /** Distinct local (Europe/Copenhagen) dates with any activity, as "YYYY-MM-DD". */
  activityDays(): Promise<string[]>;
  minutesSaved(): Promise<number>;
  totalXp(): Promise<number>;
  onboardingDone(): Promise<boolean>;
  certificates(): Promise<number>;
  /** Module slugs completed (MODULE_COMPLETED events). */
  completedModules(): Promise<string[]>;
  /** Course slugs completed (COURSE_COMPLETED events). */
  completedCourses(): Promise<string[]>;
  today(): string;
}

export interface Rule {
  /** Events that can move this badge. */
  on: readonly EventType[];
  target: number;
  /** Current progress (clamped to target by the engine). */
  current(f: FactSource, e: GamEvent): Promise<number>;
  /** Show "current / target" on the badge page (counting badges only). */
  showProgress?: boolean;
}

const count = (type: EventType, target: number, showProgress = target > 1): Rule => ({
  on: [type],
  target,
  showProgress,
  current: (f) => f.countEvents(type),
});

const anyModule = (slugs: readonly string[]): Rule => ({
  on: ["MODULE_COMPLETED"],
  target: 1,
  current: async (f) => ((await f.completedModules()).some((m) => slugs.includes(m)) ? 1 : 0),
});

const XP_EVENTS = ["LESSON_COMPLETED", "QUIZ_PASSED", "MISSION_COMPLETED", "REVIEW_ANSWERED"] as const;

export const badgeRules: Record<string, Rule> = {
  "hej-miwa": {
    on: ["ONBOARDING_DONE", "TUTOR_QUESTION"],
    target: 2,
    current: async (f) => ((await f.onboardingDone()) ? 1 : 0) + ((await f.countEvents("TUTOR_QUESTION")) > 0 ? 1 : 0),
  },
  spoergelysten: count("TUTOR_QUESTION", 10),
  "ren-plade": {
    on: ["QUIZ_PASSED"],
    target: 1,
    current: (f) => f.countEvents("QUIZ_PASSED", { key: "firstTryAll", value: true }),
  },
  "ubrudt-kaede": { on: [...EVENT_TYPES], target: 7, showProgress: true, current: async (f) => workdayStreak(await f.activityDays(), f.today()) },
  "30-dage-i-traek": { on: [...EVENT_TYPES], target: 30, showProgress: true, current: async (f) => workdayStreak(await f.activityDays(), f.today()) },
  comeback: {
    on: ["MODULE_COMPLETED"],
    target: 1,
    // The module that was just finished came after a break of 14+ days without any activity.
    current: async (f, e) => (e.type === "MODULE_COMPLETED" && hadBreakBefore(await f.activityDays(), f.today(), COMEBACK_GAP_DAYS) ? 1 : 0),
  },
  "foerste-forbindelse": count("CONNECTOR_ADDED", 1),
  automatoer: count("AUTOMATION_BUILT", 1),
  "sparet-en-time": { on: ["MISSION_COMPLETED", "TIME_SAVED"], target: 60, showProgress: true, current: (f) => f.minutesSaved() },
  "ai-act-klar": anyModule(AI_ACT_MODULES),
  "superbruger-claude": {
    on: ["COURSE_COMPLETED"],
    target: 1,
    current: async (f) => ((await f.completedCourses()).includes("claude") ? 1 : 0),
  },
  "foerste-prompt": count("PRACTICE_SENT", 1),
  "prompt-starter": count("LESSON_COMPLETED", 1),
  forloebsmester: { on: ["COURSE_COMPLETED"], target: 1, current: async (f) => ((await f.completedCourses()).length > 0 ? 1 : 0) },
  oevelsesmester: count("PRACTICE_PASSED", 10),
  certificeret: { on: ["CERTIFICATE_EARNED", "COURSE_COMPLETED"], target: 1, current: async (f) => Math.min(1, await f.certificates()) },
  ekspert: { on: XP_EVENTS, target: 5, current: async (f) => levelFor(await f.totalXp()).nr },
  mailmester: anyModule(TOPIC_MODULES.mail),
  dataknuser: anyModule(TOPIC_MODULES.data),
  researcher: anyModule(TOPIC_MODULES.research),
  moedemester: anyModule(TOPIC_MODULES.meeting),
};

// ─── Date helpers (local calendar dates as "YYYY-MM-DD") ───────────────────────────────────────────────────────────

const DAY = 86_400_000;
const toDate = (s: string) => new Date(`${s}T12:00:00Z`);
const toKey = (d: Date) => d.toISOString().slice(0, 10);
const isWeekend = (d: Date) => d.getUTCDay() === 0 || d.getUTCDay() === 6;
const prevDay = (d: Date) => new Date(d.getTime() - DAY);

/** Working days in a row with activity, ending today (or the last working day if today has none yet). Weekends never
 * break the chain; activity on a weekend does not count either. */
export function workdayStreak(days: readonly string[], today: string): number {
  const set = new Set(days);
  let d = toDate(today);
  while (isWeekend(d)) d = prevDay(d);
  if (!set.has(toKey(d))) {
    // Grace for today: the chain is still alive until the day is over.
    if (toKey(d) !== today) return 0;
    d = prevDay(d);
    while (isWeekend(d)) d = prevDay(d);
  }
  let n = 0;
  while (set.has(toKey(d))) {
    n++;
    d = prevDay(d);
    while (isWeekend(d)) d = prevDay(d);
  }
  return n;
}

/** True when the learner came back after a break of at least `gapDays` without activity, and came back within the last
 * `withinDays` days (so the module they just finished belongs to the comeback). */
export function hadBreakBefore(days: readonly string[], today: string, gapDays: number, withinDays = 30): boolean {
  const sorted = [...new Set([...days, today])].filter((d) => d <= today).sort();
  for (let i = sorted.length - 1; i > 0; i--) {
    const back = toDate(sorted[i]!), before = toDate(sorted[i - 1]!);
    if ((toDate(today).getTime() - back.getTime()) / DAY > withinDays) return false;
    if (Math.round((back.getTime() - before.getTime()) / DAY) >= gapDays) return true;
  }
  return false;
}

/** "YYYY-MM-DD" in Copenhagen time. */
export function localDay(at: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Copenhagen", year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
}
