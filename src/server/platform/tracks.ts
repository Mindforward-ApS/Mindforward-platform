import type { PrismaClient, TrackKey } from "@/generated/prisma/client";
import { writeAudit } from "@/server/audit/log";
import { learnerRetning, setLearnerTool } from "@/server/kurser/retning";

type Owner = { userId: string; organizationId: string };

/** The learner's current retning: the same tool every course page uses (src/server/kurser/retning.ts), as a track key. */
export async function currentTrackKey(db: PrismaClient, owner: Owner): Promise<string | null> {
  const tool = (await learnerRetning(db, owner)).tool;
  return tool ? tool.toUpperCase() : null;
}

/**
 * Indstillinger › Læringspræferencer › "Skift retning": the learner sets their own single active track. Other
 * enrollments are deactivated, never deleted, so progress stays. Unknown or inactive tracks are refused.
 */
export async function switchOwnTrack(db: PrismaClient, owner: Owner, trackKey: TrackKey): Promise<boolean> {
  const track = await db.track.findFirst({ where: { isActive: true, key: trackKey }, select: { id: true } });
  if (!track) return false;
  // Profile and enrollment together (before 15 Dec only the enrollment moved, so Kurser kept the onboarding tool).
  await setLearnerTool(db, owner, track.id);
  await writeAudit(db, { action: "OWN_TRACK_CHANGED", actorUserId: owner.userId, organizationId: owner.organizationId, targetType: "track", targetId: track.id, metadata: { trackKey } });
  return true;
}

/**
 * Indstillinger › Dit forløb (org admins, Marco 2026-12-15): the tool new members of the company start with when they
 * have not chosen one in the onboarding. null removes the default. Existing members' own choices are not touched.
 */
export async function setOrgDefaultTrack(db: PrismaClient, args: { organizationId: string; actorUserId: string }, trackKey: TrackKey | null): Promise<boolean> {
  const track = trackKey ? await db.track.findFirst({ where: { isActive: true, key: trackKey }, select: { id: true } }) : null;
  if (trackKey && !track) return false;
  await db.organization.update({ where: { id: args.organizationId }, data: { defaultTrackId: track?.id ?? null } });
  await writeAudit(db, { action: "ORG_DEFAULT_TRACK_CHANGED", actorUserId: args.actorUserId, organizationId: args.organizationId, targetType: "organization", targetId: args.organizationId, metadata: { trackKey } });
  return true;
}

/** The company's default tool as a track key, or null. */
export async function orgDefaultTrackKey(db: PrismaClient, organizationId: string): Promise<string | null> {
  const org = await db.organization.findUnique({ where: { id: organizationId }, select: { defaultTrack: { select: { key: true } } } });
  return org?.defaultTrack?.key ?? null;
}
