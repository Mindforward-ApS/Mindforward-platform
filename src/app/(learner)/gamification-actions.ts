"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { recordEvent, type EngineResult } from "@/server/gamification/engine";
import { prismaStore } from "@/server/gamification/store";
import { answerReview, submitMission } from "@/server/gamification/missions";
import { getHud, savePreferences, type Preferences } from "@/server/lessonflow/service";

// Gamification v1 actions used across the platform: preferences + accessibility, seen unlocks, client-side events,
// mission check-in and the review question. Every action authenticates first.

type Fail = { ok: false; error: "UNAUTHORIZED" | "INVALID" | "NOT_FOUND" };

async function actor() {
  const ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  return { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
}
function fail(err: unknown): Fail {
  if (err instanceof AuthzError) return { ok: false, error: "UNAUTHORIZED" };
  throw err;
}

const prefsPatch = z
  .object({
    learnFormat: z.enum(["read", "watch", "listen"]),
    readDepth: z.enum(["bullets", "short", "long"]),
    ttsRate: z.number().min(0.7).max(1.4),
    largeText: z.boolean(),
    highContrast: z.boolean(),
    dyslexia: z.boolean(),
    calm: z.boolean(),
  })
  .partial()
  .strict();

export async function updatePreferences(raw: unknown): Promise<{ ok: true; prefs: Preferences } | Fail> {
  const p = prefsPatch.safeParse(raw);
  if (!p.success) return { ok: false, error: "INVALID" };
  try {
    const who = await actor();
    return { ok: true, prefs: await savePreferences(db(), who.userId, p.data) };
  } catch (err) {
    return fail(err);
  }
}

export async function markBadgesSeen(raw: unknown): Promise<{ ok: true } | Fail> {
  const ids = z.array(z.string().regex(/^[a-z0-9-]+$/)).max(40).safeParse(raw);
  if (!ids.success) return { ok: false, error: "INVALID" };
  try {
    const who = await actor();
    await db().userBadge.updateMany({ where: { userId: who.userId, badgeId: { in: ids.data }, seenAt: null }, data: { seenAt: new Date() } });
    return { ok: true };
  } catch (err) {
    return fail(err);
  }
}

/** Events that happen in client-side features (sandbox connectors, automations, Miwa). Whitelisted types only. */
const clientEvent = z.object({ type: z.enum(["CONNECTOR_ADDED", "AUTOMATION_BUILT", "TUTOR_QUESTION"]), key: z.string().max(120).regex(/^[\w:.-]*$/).optional() });

export async function recordClientEvent(raw: unknown): Promise<{ ok: true; gamification: EngineResult } | Fail> {
  const p = clientEvent.safeParse(raw);
  if (!p.success) return { ok: false, error: "INVALID" };
  try {
    const who = await actor();
    const key = p.data.key ? `${p.data.type}:${p.data.key}` : null;
    return { ok: true, gamification: await recordEvent(prismaStore(db()), who, p.data.type, p.data.key ? { key: p.data.key } : {}, key) };
  } catch (err) {
    return fail(err);
  }
}

const missionInput = z.object({
  moduleSlug: z.string().regex(/^[a-z]+-m\d{2}$/),
  outcome: z.enum(["good", "okay", "failed"]),
  minutesSaved: z.union([z.literal(0), z.literal(5), z.literal(15), z.literal(30), z.literal(60)]),
  note: z.string().max(1_000).optional(),
});

export async function checkInMission(raw: unknown) {
  const p = missionInput.safeParse(raw);
  if (!p.success) return { ok: false, error: "INVALID" } as const;
  try {
    const who = await actor();
    const r = await submitMission(db(), who, p.data);
    if (r.ok) revalidatePath("/hjem");
    return r;
  } catch (err) {
    return fail(err);
  }
}

export async function answerReviewQuestion(raw: unknown) {
  const p = z.object({ reviewId: z.string().min(1).max(40), chosen: z.number().int().min(0).max(3) }).safeParse(raw);
  if (!p.success) return { ok: false, error: "INVALID" } as const;
  try {
    const who = await actor();
    return await answerReview(db(), who, p.data.reviewId, p.data.chosen);
  } catch (err) {
    return fail(err);
  }
}

/** Unseen unlocks + fresh HUD numbers, for features that record events on the server without their own unlock UI
 * (the øvemiljø). The client queues what it has not shown yet. */
export async function pullUnlocks() {
  try {
    const who = await actor();
    const [hud, unseen] = await Promise.all([
      getHud(db(), who.userId),
      db().userBadge.findMany({ where: { userId: who.userId, seenAt: null, badge: { active: true } }, orderBy: { unlockedAt: "asc" }, take: 10, select: { badge: { select: { id: true, name: true, description: true, icon: true, tier: true } } } }),
    ]);
    return { ok: true as const, hud, unseen: unseen.map((u) => u.badge) };
  } catch (err) {
    return fail(err);
  }
}
