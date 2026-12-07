import { levelFor, XP } from "./config";
import { badgeRules, type EventType, type FactSource, type GamEvent } from "./badge-rules";

// The event engine (spec 5.1). recordEvent stores one event (idempotent on dedupeKey), pays its XP (idempotent on
// sourceKey) and evaluates the active badges that listen to the event. The result is what the client shows at once.

export interface Actor {
  userId: string;
  organizationId: string | null;
  departmentId?: string | null;
}

export interface XpGrant {
  source: string;
  sourceKey: string;
  amount: number;
}

export interface BadgeRow {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: "COMMON" | "RARE";
  active: boolean;
}

/** Persistence the engine needs. Prisma in store.ts; in memory in the tests. */
export interface GamificationStore {
  /** false when an event with the same (userId, dedupeKey) exists. */
  insertEvent(actor: Actor, event: GamEvent, dedupeKey: string | null): Promise<boolean>;
  /** Inserts the grants that are new; returns the sum of XP actually paid. */
  grantXp(actor: Actor, grants: XpGrant[]): Promise<number>;
  activeBadges(): Promise<BadgeRow[]>;
  unlockedIds(userId: string): Promise<Set<string>>;
  /** false when the user already had it. */
  unlock(actor: Actor, badgeId: string): Promise<boolean>;
  setProgress(userId: string, badgeId: string, current: number, target: number): Promise<void>;
  /** Share of learners (0–100) who have the badge. */
  badgeShare(badgeId: string): Promise<number>;
  facts(actor: Actor): FactSource;
}

export interface UnlockedBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: "COMMON" | "RARE";
  /** "Kun X % har denne" (RARE only). */
  sharePct?: number;
}

export interface EngineResult {
  duplicate: boolean;
  xpGained: number;
  totalXp: number;
  level: { nr: number; title: string };
  newLevel?: { nr: number; title: string };
  unlockedBadges: UnlockedBadge[];
}

/** XP that an event pays. Keys make every source pay once per user. */
export function xpFor(event: GamEvent): XpGrant[] {
  const p = event.payload;
  const s = (k: string) => (typeof p[k] === "string" ? (p[k] as string) : "");
  switch (event.type) {
    case "LESSON_COMPLETED":
      return s("lessonId") ? [{ source: "LESSON_COMPLETED", sourceKey: `lesson:${s("lessonId")}`, amount: XP.LESSON_COMPLETED }] : [];
    case "QUIZ_PASSED":
      return s("lessonId") && p.firstTryAll === true ? [{ source: "QUIZ_FIRST_TRY", sourceKey: `quiz-first:${s("lessonId")}`, amount: XP.QUIZ_FIRST_TRY }] : [];
    case "MISSION_COMPLETED": {
      const xp = typeof p.xp === "number" && p.xp > 0 && p.xp <= 100 ? p.xp : XP.MISSION_DEFAULT;
      return s("moduleId") ? [{ source: "MISSION_COMPLETED", sourceKey: `mission:${s("moduleId")}`, amount: xp }] : [];
    }
    case "REVIEW_ANSWERED":
      return s("reviewId") ? [{ source: "REVIEW_ANSWERED", sourceKey: `review:${s("reviewId")}`, amount: XP.REVIEW_ANSWERED }] : [];
    default:
      return [];
  }
}

/** Evaluates the active badges that listen to `event`: updates progress and unlocks what is reached. */
export async function evaluateBadges(store: GamificationStore, actor: Actor, event: GamEvent): Promise<UnlockedBadge[]> {
  const [badges, have] = await Promise.all([store.activeBadges(), store.unlockedIds(actor.userId)]);
  const facts = store.facts(actor);
  const unlocked: UnlockedBadge[] = [];
  for (const b of badges) {
    const rule = badgeRules[b.id];
    if (!b.active || !rule || have.has(b.id) || !rule.on.includes(event.type)) continue;
    const current = Math.min(rule.target, Math.max(0, await rule.current(facts, event)));
    if (rule.showProgress) await store.setProgress(actor.userId, b.id, current, rule.target);
    if (current >= rule.target && (await store.unlock(actor, b.id))) {
      unlocked.push({ id: b.id, name: b.name, description: b.description, icon: b.icon, tier: b.tier, ...(b.tier === "RARE" ? { sharePct: await store.badgeShare(b.id) } : {}) });
    }
  }
  return unlocked;
}

/** The one entry point for every learner action (spec 5.1): recordEvent(userId, type, payload). */
export async function recordEvent(
  store: GamificationStore,
  actor: Actor,
  type: EventType,
  payload: Record<string, unknown> = {},
  dedupeKey: string | null = null,
): Promise<EngineResult> {
  const event: GamEvent = { type, payload };
  const facts = store.facts(actor);
  const before = await facts.totalXp();
  const fresh = await store.insertEvent(actor, event, dedupeKey);
  if (!fresh) {
    const level = levelFor(before);
    return { duplicate: true, xpGained: 0, totalXp: before, level: { nr: level.nr, title: level.title }, unlockedBadges: [] };
  }
  const xpGained = await store.grantXp(actor, xpFor(event));
  const totalXp = before + xpGained;
  const unlockedBadges = await evaluateBadges(store, actor, event);
  const from = levelFor(before), to = levelFor(totalXp);
  return {
    duplicate: false,
    xpGained,
    totalXp,
    level: { nr: to.nr, title: to.title },
    ...(to.nr > from.nr ? { newLevel: { nr: to.nr, title: to.title } } : {}),
    unlockedBadges,
  };
}

/** Several events from one action (e.g. lesson + quiz + module) folded into one answer for the client. */
export function mergeResults(results: EngineResult[]): EngineResult | null {
  if (!results.length) return null;
  const last = results.at(-1)!;
  const levelUps = results.map((r) => r.newLevel).filter((l): l is NonNullable<typeof l> => !!l);
  return {
    duplicate: results.every((r) => r.duplicate),
    xpGained: results.reduce((s, r) => s + r.xpGained, 0),
    totalXp: last.totalXp,
    level: last.level,
    ...(levelUps.length ? { newLevel: levelUps.at(-1)! } : {}),
    unlockedBadges: results.flatMap((r) => r.unlockedBadges),
  };
}
