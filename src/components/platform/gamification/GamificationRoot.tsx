import { Suspense } from "react";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { LEVELS } from "@/server/gamification/config";
import { getHud, getPreferences } from "@/server/lessonflow/service";
import { GamificationInit } from "./GamificationInit";

// Learner layout: HUD numbers, preferences and unseen unlocks for the client store (gamification v1). Badges unlocked
// on pages without their own unlock UI are shown on the next page load; seen ones are marked by the layer.
async function Load() {
  const ctx = await getAuthContext();
  if (!ctx) return null;
  const userId = ctx.user.id;
  const orgId = ctx.session.activeOrganizationId;
  const [hud, prefs, unseen, org] = await Promise.all([
    getHud(db(), userId),
    getPreferences(db(), userId),
    db().userBadge.findMany({ where: { userId, seenAt: null, badge: { active: true } }, orderBy: { unlockedAt: "asc" }, take: 10, select: { badge: { select: { id: true, name: true, description: true, icon: true, tier: true } } } }),
    orgId ? db().organization.findUnique({ where: { id: orgId }, select: { type: true } }) : null,
  ]);
  return <GamificationInit hud={hud} prefs={prefs} unseen={unseen.map((u) => u.badge)} levels={LEVELS.map((l) => ({ title: l.title, minXp: l.minXp }))} noXp={org?.type === "BUSINESS"} />;
}

export function GamificationRoot() {
  return (
    <Suspense fallback={null}>
      <Load />
    </Suspense>
  );
}
