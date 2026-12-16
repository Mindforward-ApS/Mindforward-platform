import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { writeAudit } from "@/server/audit/log";

// One-off clean-up after the account-model fix (Marco 2026-12-16): until then /start created a "Personlig konto" for
// everybody, so business owners and employees also got an empty private account (audit 15 Dec 2026). This finds the
// private accounts that are safe to remove and removes them. Run by scripts/ryd-dobbeltkonti.ts (dry run by default).

export interface DuplicatePersonalOrg {
  userId: string;
  email: string;
  personalOrgId: string;
  personalOrgName: string;
  personalCreatedAt: Date;
  /** The company the user keeps (their oldest active business membership). */
  businessOrgId: string;
  businessOrgName: string;
  businessRole: string;
  onboardingStarted: boolean;
}

/** Everything that counts as progress or money in an organization: if any exists, the private account is kept. */
async function hasProgressOrPayments(db: PrismaClient, organizationId: string, userId: string): Promise<boolean> {
  const owner = { organizationId, userId };
  const counts = await Promise.all([
    db.kursusFremdrift.count({ where: owner }),
    db.courseLessonCompletion.count({ where: owner }),
    db.attempt.count({ where: owner }),
    db.certificate.count({ where: { organizationId } }),
    db.placementResult.count({ where: { organizationId } }),
    db.xpEntry.count({ where: owner }),
    db.userBadge.count({ where: owner }),
    db.monthlyAssignment.count({ where: { organizationId } }),
    db.subscription.count({ where: { organizationId } }),
    db.withdrawalRequest.count({ where: { organizationId } }),
  ]);
  return counts.some((n) => n > 0);
}

/**
 * Users who have both an empty, automatically created private account and a company. Empty = the user is its only
 * member ever, no progress, no payments, no Stripe customer. Users who explicitly chose Privat at sign-up are skipped.
 */
export async function findDuplicatePersonalOrgs(db: PrismaClient): Promise<DuplicatePersonalOrg[]> {
  const personal = await db.membership.findMany({
    where: {
      role: "OWNER",
      deactivatedAt: null,
      organization: { type: "PERSONAL", deletedAt: null, stripeCustomerId: null },
      // (SQL: "not PERSONAL" would also drop NULL, i.e. every account from before the choice was stored.)
      user: { OR: [{ signupAccountType: null }, { signupAccountType: "BUSINESS" }] },
    },
    orderBy: { createdAt: "asc" },
    select: {
      userId: true,
      user: { select: { email: true } },
      organization: { select: { id: true, name: true, createdAt: true, _count: { select: { members: true } } } },
    },
  });
  const out: DuplicatePersonalOrg[] = [];
  for (const m of personal) {
    if (m.organization._count.members !== 1) continue;
    const business = await db.membership.findFirst({
      where: { userId: m.userId, deactivatedAt: null, organization: { type: "BUSINESS", deletedAt: null } },
      orderBy: { createdAt: "asc" },
      select: { role: true, organization: { select: { id: true, name: true } } },
    });
    if (!business) continue;
    if (await hasProgressOrPayments(db, m.organization.id, m.userId)) continue;
    const profile = await db.onboardingProfile.findUnique({ where: { organizationId_userId: { organizationId: m.organization.id, userId: m.userId } }, select: { id: true } });
    out.push({
      userId: m.userId,
      email: m.user.email,
      personalOrgId: m.organization.id,
      personalOrgName: m.organization.name,
      personalCreatedAt: m.organization.createdAt,
      businessOrgId: business.organization.id,
      businessOrgName: business.organization.name,
      businessRole: business.role,
      onboardingStarted: Boolean(profile),
    });
  }
  return out;
}

/**
 * Removes one empty private account (re-checked inside the transaction): sessions that had it active move to the
 * company, the organization is deleted (its membership, onboarding answers and enrollments cascade), audit-logged.
 */
export async function removeDuplicatePersonalOrg(db: PrismaClient, d: DuplicatePersonalOrg): Promise<boolean> {
  if (await hasProgressOrPayments(db, d.personalOrgId, d.userId)) return false;
  return db.$transaction(async (tx) => {
    const org = await tx.organization.findUnique({ where: { id: d.personalOrgId }, select: { type: true, deletedAt: true, _count: { select: { members: true } } } });
    if (!org || org.type !== "PERSONAL" || org.deletedAt || org._count.members !== 1) return false;
    await tx.session.updateMany({ where: { userId: d.userId, activeOrganizationId: d.personalOrgId }, data: { activeOrganizationId: d.businessOrgId } });
    await tx.organization.delete({ where: { id: d.personalOrgId } });
    await writeAudit(tx, {
      action: "ORG_DUPLICATE_PERSONAL_REMOVED",
      actorType: "SYSTEM",
      targetType: "organization",
      targetId: d.personalOrgId,
      metadata: { userId: d.userId, keptOrganizationId: d.businessOrgId, via: "scripts/ryd-dobbeltkonti.ts" },
    });
    return true;
  });
}
