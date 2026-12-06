// Gamification v1 (Marco 2026-12-06): XP sources and the level ladder. Numbers are config, not UI — change them here.

export const XP = {
  LESSON_COMPLETED: 20,
  QUIZ_FIRST_TRY: 5,
  /** Missions set their own XP (30–50) in the module JSON; this is the fallback. */
  MISSION_DEFAULT: 40,
  REVIEW_ANSWERED: 5,
} as const;

export interface Level {
  nr: number;
  title: string;
  minXp: number;
}

export const LEVELS: readonly Level[] = [
  { nr: 1, title: "Nysgerrig", minXp: 0 },
  { nr: 2, title: "Prøver", minXp: 100 },
  { nr: 3, title: "Bruger", minXp: 300 },
  { nr: 4, title: "Automatør", minXp: 700 },
  { nr: 5, title: "Superbruger", minXp: 1500 },
];

export function levelFor(xp: number): Level {
  return [...LEVELS].reverse().find((l) => xp >= l.minXp) ?? LEVELS[0]!;
}

/** Progress towards the next level: { level, next, pct } (pct 100 at the top level). */
export function levelProgress(xp: number) {
  const level = levelFor(xp);
  const next = LEVELS.find((l) => l.minXp > xp) ?? null;
  const pct = next ? Math.round(((xp - level.minXp) / (next.minXp - level.minXp)) * 100) : 100;
  return { level, next, pct };
}

/** Review question three days after a module (Inngest cron picks them up). */
export const REVIEW_AFTER_DAYS = 3;

/** A break of this many days before finishing a module unlocks "Comeback". */
export const COMEBACK_GAP_DAYS = 14;

/** A working day is 7.5 hours (timesparer: "svarer til X arbejdsdage"). */
export const WORKDAY_MINUTES = 450;

/** Modules that count as the AI Act module (badge "Sikker bruger"). */
export const AI_ACT_MODULES = ["claude-m15", "chatgpt-m14", "copilot-m14"];

/** Topic modules for the current topic badges (Mailmester, Dataknuser, Researcher, Mødemester). */
export const TOPIC_MODULES: Record<"mail" | "data" | "research" | "meeting", string[]> = {
  mail: ["chatgpt-m12", "claude-m12", "copilot-m08"],
  data: ["chatgpt-m16", "claude-m08", "claude-m18"],
  research: ["chatgpt-m06", "claude-m06", "copilot-m06"],
  meeting: ["chatgpt-m17", "copilot-m09"],
};
