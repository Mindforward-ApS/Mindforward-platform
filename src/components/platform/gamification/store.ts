"use client";

import { useSyncExternalStore } from "react";
import { format, getMessages, type Messages } from "@/lib/i18n";
import { badgeText, levelName } from "./names";

// Client state for gamification v1 (Marco 2026-12-06): the HUD numbers (XP, level, streak, badge count), the
// accessibility/learning preferences and the unlock queue. One module-level store, so any component can announce a
// result without wrapping the app in a provider. The server sends the initial values (GamificationRoot).

export interface UnlockBadge {
  id: string;
  name: string;
  description?: string;
  icon: string;
  tier: "COMMON" | "RARE";
  sharePct?: number;
}
export interface GamificationResult {
  xpGained: number;
  totalXp: number;
  level: { nr: number; title: string };
  newLevel?: { nr: number; title: string };
  unlockedBadges: UnlockBadge[];
}
export interface Hud {
  xp: number;
  level: { nr: number; title: string };
  next: { title: string; minXp: number } | null;
  pct: number;
  streak: number;
  badges: { unlocked: number; total: number };
}
export interface Prefs {
  learnFormat: "read" | "watch" | "listen";
  readDepth: "bullets" | "short" | "long";
  ttsRate: number;
  largeText: boolean;
  highContrast: boolean;
  dyslexia: boolean;
  calm: boolean;
}
export type QueueItem = { key: string; kind: "badge"; badge: UnlockBadge; counted?: boolean } | { key: string; kind: "level"; level: { nr: number; title: string } };

interface State {
  ready: boolean;
  hud: Hud;
  prefs: Prefs;
  queue: QueueItem[];
  /** Bumps when the badge counter should hop. */
  bump: number;
  /** Text for the polite live region ("Badge låst op: Ren plade. +20 XP"). */
  said: string;
}

/** The level ladder comes from the server config (src/server/gamification/config.ts) via init(). */
let LEVEL_STEPS: number[] = [0];
/** Companies get no XP at all (00 § 10k): no "+X XP" and no level-up scene. Set by init(). */
let NO_XP = false;
let TITLES: string[] = ["Nysgerrig"];
/** The viewer's dictionary for the live-region text; set by GamificationInit (Danish until then). */
let T: Messages = getMessages("da");

const INITIAL: State = {
  ready: false,
  hud: { xp: 0, level: { nr: 1, title: "Nysgerrig" }, next: { title: "Prøver", minXp: 100 }, pct: 0, streak: 0, badges: { unlocked: 0, total: 0 } },
  prefs: { learnFormat: "read", readDepth: "short", ttsRate: 1, largeText: false, highContrast: false, dyslexia: false, calm: false },
  queue: [],
  bump: 0,
  said: "",
};
let state: State = INITIAL;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  emit();
};

function hudFor(xp: number, prev: Hud): Hud {
  const i = Math.max(0, LEVEL_STEPS.findLastIndex((m) => xp >= m));
  const nextMin = LEVEL_STEPS[i + 1];
  const pct = nextMin === undefined ? 100 : Math.round(((xp - LEVEL_STEPS[i]!) / (nextMin - LEVEL_STEPS[i]!)) * 100);
  return { ...prev, xp, level: { nr: i + 1, title: TITLES[i]! }, next: nextMin === undefined ? null : { title: TITLES[i + 1]!, minXp: nextMin }, pct };
}

let seq = 0;
let early: Partial<Prefs> = {};
/** Badges already shown in this tab (seenAt is set right after, but a pull may race it). */
const shown = new Set<string>();
export const gamification = {
  get: () => state,
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  init(hud: Hud, prefs: Prefs, unseen: UnlockBadge[], levels: { title: string; minXp: number }[], noXp = false) {
    if (state.ready) return;
    NO_XP = noXp;
    LEVEL_STEPS = levels.map((l) => l.minXp);
    TITLES = levels.map((l) => l.title);
    // A setting changed before the server's numbers arrived wins over them.
    set({ ready: true, hud, prefs: { ...prefs, ...early }, queue: unseen.map((b) => ({ key: `u${seq++}`, kind: "badge" as const, badge: b, counted: true })) });
  },
  setMessages(t: Messages) {
    T = t;
  },
  setPrefs(p: Partial<Prefs>) {
    if (!state.ready) early = { ...early, ...p };
    set({ prefs: { ...state.prefs, ...p } });
  },
  say(text: string) {
    // Re-announce identical text by clearing first.
    set({ said: "" });
    queueMicrotask(() => set({ said: text }));
  },
  /** Everything an action returned: XP, level up and unlocked badges, shown at once (spec 5.2). */
  announce(r: GamificationResult | null | undefined) {
    if (!r) return;
    const items: QueueItem[] = [];
    if (r.newLevel && !NO_XP) items.push({ key: `l${seq++}`, kind: "level", level: r.newLevel });
    for (const b of r.unlockedBadges) items.push({ key: `b${seq++}`, kind: "badge", badge: b });
    set({ hud: hudFor(r.totalXp, state.hud), queue: [...state.queue, ...items] });
    const parts = [
      ...r.unlockedBadges.map((b) => format(T.app.unlock.saidBadge, { name: badgeText(T, b.id, b).name })),
      ...(r.newLevel && !NO_XP ? [format(T.app.unlock.saidLevel, { title: levelName(T, r.newLevel.title) })] : []),
      ...(r.xpGained > 0 && !NO_XP ? [`+${r.xpGained} XP.`] : []),
    ];
    if (parts.length) gamification.say(parts.join(" "));
  },
  /** Server-side unlocks (øvemiljø): queue the unseen badges not shown yet and take the fresh HUD numbers. */
  receive(hud: Hud, unseen: UnlockBadge[]) {
    const queued = new Set(state.queue.flatMap((q) => (q.kind === "badge" ? [q.badge.id] : [])));
    const fresh = unseen.filter((b) => !queued.has(b.id) && !shown.has(b.id));
    if (!fresh.length) return set({ hud: { ...hud, badges: { ...hud.badges, unlocked: hud.badges.unlocked } } });
    set({ hud, queue: [...state.queue, ...fresh.map((b) => ({ key: `p${seq++}`, kind: "badge" as const, badge: b, counted: true }))] });
    gamification.say(fresh.map((b) => format(T.app.unlock.saidBadge, { name: badgeText(T, b.id, b).name })).join(" "));
  },
  /** The head of the queue is done: drop it and hop the counter if it was a badge. */
  shift() {
    const [head, ...rest] = state.queue;
    if (!head) return;
    if (head.kind === "badge") shown.add(head.badge.id);
    const hud = head.kind === "badge" && !head.counted ? { ...state.hud, badges: { ...state.hud.badges, unlocked: Math.min(state.hud.badges.total || Infinity, state.hud.badges.unlocked + 1) } } : state.hud;
    set({ queue: rest, hud, bump: head.kind === "badge" ? state.bump + 1 : state.bump });
  },
};

export function useGamification<T>(pick: (s: State) => T): T {
  // The server (and hydration) always sees the initial state; the real numbers arrive right after.
  return useSyncExternalStore(gamification.subscribe, () => pick(state), () => pick(INITIAL));
}

/** Calm mode (spec 6): the user's setting or the OS "reduce motion". */
export function useCalm(): boolean {
  const calm = useGamification((s) => s.prefs.calm);
  const reduced = useSyncExternalStore(
    (l) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", l);
      return () => m.removeEventListener("change", l);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  return calm || reduced;
}
