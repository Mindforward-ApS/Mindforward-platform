import { cache } from "react";
import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import type { LearnFormat, ReadDepth } from "@/lib/lesson-flow";
import { levelProgress } from "@/server/gamification/config";
import { prismaFacts } from "@/server/gamification/store";
import { workdayStreak } from "@/server/gamification/badge-rules";
import { SANDBOX_ONLY_BADGES } from "@/server/gamification/catalog";

// The learner's preferences (how they like to learn, accessibility) and the gamification HUD numbers. The old four-step
// lesson flow on the Greb courses in the database is gone (Marco 2026-12-16): lessons live in content/kurser now.

export interface HudData {
  xp: number;
  level: { nr: number; title: string };
  next: { title: string; minXp: number } | null;
  pct: number;
  streak: number;
  badges: { unlocked: number; total: number };
}

export interface Preferences {
  learnFormat: LearnFormat;
  readDepth: ReadDepth;
  ttsRate: number;
  largeText: boolean;
  highContrast: boolean;
  dyslexia: boolean;
  calm: boolean;
}

export const DEFAULT_PREFERENCES: Preferences = { learnFormat: "read", readDepth: "short", ttsRate: 1, largeText: false, highContrast: false, dyslexia: false, calm: false };

async function getPreferencesUncached(db: PrismaClient, userId: string): Promise<Preferences> {
  const p = await db.learnerPreference.findUnique({ where: { userId } });
  if (!p) return DEFAULT_PREFERENCES;
  const learnFormat = (["read", "watch", "listen"] as const).find((f) => f === p.learnFormat) ?? "read";
  const readDepth = (["bullets", "short", "long"] as const).find((d) => d === p.readDepth) ?? "short";
  return { learnFormat, readDepth, ttsRate: p.ttsRate, largeText: p.largeText, highContrast: p.highContrast, dyslexia: p.dyslexia, calm: p.calm };
}

export async function savePreferences(db: PrismaClient, userId: string, patch: Partial<Preferences>): Promise<Preferences> {
  await db.learnerPreference.upsert({ where: { userId }, create: { userId, ...DEFAULT_PREFERENCES, ...patch }, update: patch });
  return getPreferences(db, userId);
}

async function getHudUncached(db: PrismaClient, userId: string): Promise<HudData> {
  const facts = prismaFacts(db, { userId, organizationId: null });
  const [xp, days, unlocked, total] = await Promise.all([
    facts.totalXp(),
    facts.activityDays(),
    db.userBadge.count({ where: { userId, badge: { active: true } } }),
    db.badge.count({ where: { active: true, hidden: false, id: { notIn: [...SANDBOX_ONLY_BADGES] } } }),
  ]);
  const { level, next, pct } = levelProgress(xp);
  return { xp, level: { nr: level.nr, title: level.title }, next: next ? { title: next.title, minXp: next.minXp } : null, pct, streak: workdayStreak(days, facts.today()), badges: { unlocked, total } };
}

/** Once per request (React cache): several parts of a page ask for the same thing (Marco 2026-12-09, speed). */
export const getPreferences = cache(getPreferencesUncached);

/** Once per request (React cache): several parts of a page ask for the same thing (Marco 2026-12-09, speed). */
export const getHud = cache(getHudUncached);
