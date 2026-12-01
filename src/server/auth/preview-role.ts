import "server-only";
import { randomUUID } from "node:crypto";
import type { PrismaClient } from "@/generated/prisma/client";
import { PREVIEW_DEMO_EMAIL, ensurePreviewDemoUser } from "@/server/auth/preview-access";
import { setActiveOrganization } from "@/server/orgs/service";

// Preview only (Marco 2026-12-01: "så jeg kan skifte min profil mellem admin og normal"). The demo user switches
// between "medarbejder" (personal account, learner view) and "admin" (owner of a demo company with colleagues, plus
// the owner-admin area). Called only from /api/dev/rolle, which is locked like /api/dev/adgang.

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

export async function setPreviewRole(db: PrismaClient, userId: string, sessionId: string, role: "admin" | "medarbejder"): Promise<boolean> {
  const user = await db.user.findUnique({ where: { id: userId }, select: { email: true } });
  if (user?.email !== PREVIEW_DEMO_EMAIL) return false;
  if (role === "admin") {
    const orgId = await ensureDemoCompany(db, userId);
    // Owner-admin needs GREB_ADMIN + a 2FA step-up on the session; for the demo user only, on preview only.
    await db.user.update({ where: { id: userId }, data: { platformRole: "GREB_ADMIN", twoFactorEnabled: true } });
    await db.session.update({ where: { id: sessionId }, data: { twoFactorVerifiedAt: new Date() } });
    await setActiveOrganization(db, sessionId, orgId);
  } else {
    const { organizationId } = await ensurePreviewDemoUser(db);
    await db.user.update({ where: { id: userId }, data: { platformRole: "USER" } });
    await setActiveOrganization(db, sessionId, organizationId);
  }
  return true;
}
