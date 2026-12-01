import type { PrismaClient, TrackKey } from "@/generated/prisma/client";
import { writeAudit } from "@/server/audit/log";
import { enrollInTrack } from "@/server/orgs/invitations";

type Owner = { userId: string; organizationId: string };

/** The learner's current retning in this organization: the active track enrollment, or null when none is chosen. */
export async function currentTrackKey(db: PrismaClient, owner: Owner): Promise<string | null> {
  const row = await db.trackEnrollment.findFirst({
    where: { userId: owner.userId, organizationId: owner.organizationId, active: true },
    orderBy: { updatedAt: "desc" },
    select: { track: { select: { key: true } } },
  });
  return row?.track.key ?? null;
}

/**
 * Indstillinger › Læringspræferencer › "Skift retning": the learner sets their own single active track. Other
 * enrollments are deactivated, never deleted, so progress stays. Unknown or inactive tracks are refused.
 */
export async function switchOwnTrack(db: PrismaClient, owner: Owner, trackKey: TrackKey): Promise<boolean> {
  const track = await db.track.findFirst({ where: { isActive: true, key: trackKey }, select: { id: true } });
  if (!track) return false;
  await db.$transaction(async (tx) => {
    await tx.trackEnrollment.updateMany({ where: { organizationId: owner.organizationId, userId: owner.userId, trackId: { not: track.id } }, data: { active: false } });
    const existing = await tx.trackEnrollment.findUnique({ where: { organizationId_userId_trackId: { organizationId: owner.organizationId, userId: owner.userId, trackId: track.id } }, select: { licenseTier: true } });
    await enrollInTrack(tx, owner.organizationId, owner.userId, track.id, existing?.licenseTier ?? null);
  });
  await writeAudit(db, { action: "OWN_TRACK_CHANGED", actorUserId: owner.userId, organizationId: owner.organizationId, targetType: "track", targetId: track.id, metadata: { trackKey } });
  return true;
}
