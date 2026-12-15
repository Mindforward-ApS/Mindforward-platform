import "server-only";
import { cache } from "react";
import type { PrismaClient } from "@/generated/prisma/client";
import { findStilling } from "@/lib/stillinger";
import { canSeeKursus, resolveTool, roleVariantFor, type RoleVariant, type Tool, type ToolSource } from "@/lib/kurser-retning";

// The learner's retning from what is stored (Marco 2026-12-15: "den retning man vælger, det er det eneste kursus man
// skal kunne se … onboarding-flowet, der vælger de retning, stilling, så det former hele deres profil"). One read per
// request (React cache), used by every page and action that shows or opens courses. Rules: src/lib/kurser-retning.ts.

type Owner = { userId: string; organizationId: string };

export interface LearnerRetning {
  tool: Tool | null;
  toolSource: ToolSource | null;
  /** content/stillinger slugs from the onboarding (Dit job), in this organization or, if not answered here, another. */
  stillingSlug: string | null;
  brancheSlug: string | null;
  grundrolle: string | null;
  /** Membership.jobRole (set by an admin). */
  jobRole: string | null;
  /** The lessons' role variant for this learner (salg, marketing, økonomi) or null for the general example. */
  variant: RoleVariant | null;
}

export async function learnerRetning(db: PrismaClient, owner: Owner): Promise<LearnerRetning> {
  return once(db, owner.userId, owner.organizationId);
}

const once = cache(async (db: PrismaClient, userId: string, organizationId: string): Promise<LearnerRetning> => {
  const [profile, enrollments, org, membership, allOthers, memberOf] = await Promise.all([
    db.onboardingProfile.findUnique({
      where: { organizationId_userId: { userId, organizationId } },
      select: { stillingSlug: true, brancheSlug: true, track: { select: { key: true } } },
    }),
    db.trackEnrollment.findMany({
      where: { userId, organizationId, active: true },
      orderBy: { updatedAt: "desc" },
      select: { updatedAt: true, track: { select: { key: true } } },
    }),
    db.organization.findUnique({ where: { id: organizationId }, select: { defaultTrack: { select: { key: true } } } }),
    db.membership.findFirst({ where: { userId, organizationId, deactivatedAt: null }, select: { jobRole: true } }),
    // The learner's answers in their other organizations (filtered below to those they are still a member of).
    db.onboardingProfile.findMany({
      where: { userId, organizationId: { not: organizationId } },
      orderBy: { updatedAt: "desc" },
      select: { organizationId: true, stillingSlug: true, brancheSlug: true, completedAt: true, track: { select: { key: true } } },
    }),
    db.membership.findMany({ where: { userId, deactivatedAt: null, organization: { deletedAt: null } }, select: { organizationId: true } }),
  ]);
  const live = new Set(memberOf.map((m) => m.organizationId));
  // Completed onboardings first, then the newest.
  const others = allOthers.filter((p) => live.has(p.organizationId)).sort((a, b) => Number(Boolean(b.completedAt)) - Number(Boolean(a.completedAt)));
  const resolved = resolveTool({
    profile: profile?.track?.key ?? null,
    enrollments: enrollments.map((e) => ({ key: e.track.key, updatedAt: e.updatedAt })),
    orgDefault: org?.defaultTrack?.key ?? null,
    otherProfiles: others.map((p) => ({ key: p.track?.key ?? null })),
  });
  // Dit job: the answer in this organization, else the newest answer elsewhere (nobody is asked twice).
  const job = profile?.stillingSlug ? profile : (others.find((p) => p.stillingSlug) ?? profile);
  const stilling = findStilling(job?.stillingSlug);
  const jobRole = membership?.jobRole ?? null;
  return {
    tool: resolved?.tool ?? null,
    toolSource: resolved?.source ?? null,
    stillingSlug: stilling?.slug ?? null,
    brancheSlug: stilling?.branche.slug ?? job?.brancheSlug ?? null,
    grundrolle: stilling?.grundrolle ?? null,
    jobRole,
    variant: roleVariantFor({ grundrolle: stilling?.grundrolle, jobRole }),
  };
});

/**
 * Switch tool (Indstillinger › Dit forløb, the onboarding and Kurser): the profile points at the new track and only that
 * enrollment is active. The other enrollments are deactivated, never deleted, so progress in the other course is kept.
 */
export async function setLearnerTool(db: PrismaClient, owner: Owner, trackId: string): Promise<void> {
  await db.$transaction(async (tx) => {
    await tx.onboardingProfile.upsert({
      where: { organizationId_userId: owner },
      create: { ...owner, trackId },
      update: { trackId },
    });
    await tx.trackEnrollment.updateMany({ where: { ...owner, trackId: { not: trackId } }, data: { active: false } });
    await tx.trackEnrollment.upsert({
      where: { organizationId_userId_trackId: { ...owner, trackId } },
      create: { ...owner, trackId, active: true },
      update: { active: true },
    });
  });
}

/** May the learner open this course (its lessons, exams, answers)? Forstå AI always; a tool course only for their tool. */
export async function mayOpenKursus(db: PrismaClient, owner: Owner, kursusTool: Tool | null): Promise<boolean> {
  return canSeeKursus(kursusTool, (await learnerRetning(db, owner)).tool);
}
