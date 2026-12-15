import "server-only";
import { randomUUID } from "node:crypto";
import type { PrismaClient } from "@/generated/prisma/client";
import { PREVIEW_DEMO_EMAIL, ensurePreviewDemoUser } from "@/server/auth/preview-access";
import { setActiveOrganization } from "@/server/orgs/service";

// Preview only (Marco 2026-12-01: "så jeg kan skifte min profil mellem admin og normal"; 2026-12-10: three profiles).
// The demo user switches between "admin" (owner of a demo company with colleagues), "medarbejder" (employee in the same
// company) and "privat" (personal account). The
// owner console (/admin) is Marco and Nicholas' own panel and is never reachable from the platform. Called only from /api/dev/rolle, which is locked like /api/dev/adgang.

const COMPANY = "Nordlys Demo A/S";
const COLLEAGUES = ["Sofie Larsen", "Thomas Pedersen", "Emma Christensen", "Daniel Madsen", "Ida Hansen", "Mathias Kristensen"];

async function ensureDemoCompany(db: PrismaClient, userId: string): Promise<string> {
  const existing = await db.membership.findFirst({ where: { userId, organization: { name: COMPANY, type: "BUSINESS" } }, select: { organizationId: true } });
  if (existing) return existing.organizationId;
  const org = await db.organization.create({ data: { id: randomUUID(), name: COMPANY, slug: `nordlys-demo-${randomUUID().slice(0, 6)}`, type: "BUSINESS", seatLimit: 25, dpaAcceptedAt: new Date(), dpaVersion: "dpa.v1" } });
  await db.membership.create({ data: { id: randomUUID(), organizationId: org.id, userId, role: "OWNER" } });
  for (const name of COLLEAGUES) {
    const email = `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@preview.mindforward.invalid`;
    const u = await db.user.upsert({ where: { email }, create: { id: randomUUID(), email, name, emailVerified: true }, update: {}, select: { id: true } });
    await db.membership.create({ data: { id: randomUUID(), organizationId: org.id, userId: u.id, role: "LEARNER" } });
  }
  return org.id;
}

/** The three preview profiles (Marco 2026-12-10): admin = owner of the demo company, medarbejder = an ordinary employee
 *  in the same company (B2B, what customers get), privat = the personal account (B2C). */
export type PreviewRole = "admin" | "medarbejder" | "privat";

export async function setPreviewRole(db: PrismaClient, userId: string, sessionId: string, role: PreviewRole): Promise<boolean> {
  const user = await db.user.findUnique({ where: { id: userId }, select: { email: true } });
  if (user?.email !== PREVIEW_DEMO_EMAIL) return false;
  const personal = await ensurePreviewDemoUser(db);
  if (role === "privat") {
    await setActiveOrganization(db, sessionId, personal.organizationId);
    return true;
  }
  const orgId = await ensureDemoCompany(db, userId);
  await db.membership.update({ where: { organizationId_userId: { organizationId: orgId, userId } }, data: { role: role === "admin" ? "OWNER" : "LEARNER" } });
  if (role === "medarbejder") {
    // Same tool as in the personal account, and onboarding counts as done, so the employee lands on the dashboard.
    const own = await db.onboardingProfile.findUnique({ where: { organizationId_userId: { organizationId: personal.organizationId, userId } }, select: { trackId: true } });
    await db.onboardingProfile.upsert({
      where: { organizationId_userId: { organizationId: orgId, userId } },
      create: { userId, organizationId: orgId, trackId: own?.trackId ?? null, completedAt: new Date() },
      update: {},
    });
  }
  await setActiveOrganization(db, sessionId, orgId);
  return true;
}
