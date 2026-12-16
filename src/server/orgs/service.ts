import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import type { Organization, PrismaClient } from "@/generated/prisma/client";
import { billingRules } from "@/lib/config/plans";
import { writeAudit } from "@/server/audit/log";
import { privateSignupEnabled } from "./private-signup";
import { allowedAccountType, decideStart, isJoinPath, type AccountType } from "./start";

/** B2B without a chosen licence count: the minimum (docs/07: min. 5); billing (M6) sets Subscription.quantity later. */
const BUSINESS_MIN_SEATS = billingRules.b2bMinSeats;

function slugify(name: string): string {
  const base = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/æ/g, "ae")
    .replace(/ø/g, "oe")
    .replace(/å/g, "aa")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `${base || "org"}-${randomUUID().slice(0, 6)}`;
}

export async function setActiveOrganization(db: PrismaClient, sessionId: string, organizationId: string): Promise<void> {
  await db.session.update({ where: { id: sessionId }, data: { activeOrganizationId: organizationId } });
}

export interface StartArgs {
  user: { id: string; email: string; name: string };
  sessionId: string;
  activeOrganizationId: string | null;
  /** ?next= after login: an invitation or join link means "no org of my own". */
  next?: string | null;
  /** PRIVAT_TILMELDING; defaults to the env switch (tests pass it). */
  privateSignup?: boolean;
}

export type StartResult = { redirectTo: string; organizationId?: string };

/** Where a signed-in user continues without a finished onboarding: its first screen, or the Privat/Virksomhed choice. */
export const ONBOARDING_PATH = "/kom-i-gang?trin=tilgaengelighed";
export const CHOOSE_TYPE_PATH = "/kom-i-gang?trin=type";

/**
 * Post-login step: pick the user's organization context, or create exactly the one they chose (Marco 2026-12-16).
 * Never an automatic "Personlig konto" for a business sign-up, an invited/joining employee or someone who chose nothing.
 */
export async function runStart(db: PrismaClient, args: StartArgs): Promise<StartResult> {
  const [memberships, invitations, user] = await Promise.all([
    db.membership.findMany({
      where: { userId: args.user.id, deactivatedAt: null, organization: { deletedAt: null } },
      orderBy: { createdAt: "asc" },
      select: { organizationId: true, organization: { select: { type: true } } },
    }),
    db.invitation.findMany({
      where: { email: args.user.email.toLowerCase(), status: "pending", expiresAt: { gt: new Date() } },
      orderBy: { createdAt: "asc" },
      select: { id: true },
    }),
    db.user.findUnique({ where: { id: args.user.id }, select: { signupAccountType: true } }),
  ]);

  const decision = decideStart({
    activeOrganizationId: args.activeOrganizationId,
    memberships: memberships.map((m) => ({ organizationId: m.organizationId, type: m.organization.type })),
    pendingInvitationIds: invitations.map((i) => i.id),
    chosen: user?.signupAccountType ?? null,
    joining: isJoinPath(args.next),
    privateSignup: args.privateSignup ?? privateSignupEnabled(),
  });

  switch (decision.kind) {
    case "continue":
      return { redirectTo: "/konto", organizationId: args.activeOrganizationId ?? undefined };
    case "activate":
      await setActiveOrganization(db, args.sessionId, decision.organizationId);
      return { redirectTo: "/konto", organizationId: decision.organizationId };
    case "open-invitation":
      return { redirectTo: `/invitation/${decision.invitationId}` };
    case "follow-next":
      return { redirectTo: args.next ?? CHOOSE_TYPE_PATH };
    case "business-onboarding":
      return { redirectTo: ONBOARDING_PATH };
    case "choose-type":
      return { redirectTo: CHOOSE_TYPE_PATH };
    case "create-personal-org": {
      const org = await createPersonalOrg(db, args.user);
      await setActiveOrganization(db, args.sessionId, org.id);
      return { redirectTo: "/konto", organizationId: org.id };
    }
  }
}

/**
 * Stores the account type chosen at sign-up (Privat / Virksomhed) on the user, server-side, so a reload, a later login
 * or SSO keeps it. Only the first choice of a user without any organization counts: an existing account is never
 * re-typed by signing up again.
 */
export async function chooseAccountType(db: PrismaClient, userId: string, requested: AccountType, privateSignup: boolean = privateSignupEnabled()): Promise<AccountType> {
  // While private sign-up is off, Privat is never stored or started (a stored Privat from before the switch counts as
  // Virksomhed for a user without any organization). allowedAccountType keeps BUSINESS as it is.
  const type = allowedAccountType(requested, privateSignup) ?? requested;
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { signupAccountType: true, memberships: { where: { deactivatedAt: null, organization: { deletedAt: null } }, select: { id: true }, take: 1 } },
  });
  if (!user) throw new Error("user not found");
  if (user.signupAccountType) {
    const stored = user.signupAccountType as AccountType;
    const allowed = allowedAccountType(stored, privateSignup) ?? stored;
    // Privat stored before the switch, no organization yet: it starts as a company now, so store that.
    if (allowed !== stored && user.memberships.length === 0) await db.user.update({ where: { id: userId }, data: { signupAccountType: allowed } });
    return allowed;
  }
  if (user.memberships.length > 0) return type;
  await db.user.update({ where: { id: userId }, data: { signupAccountType: type } });
  return type;
}

/** The Privat/Virksomhed step for a signed-in user without an organization: saves the choice (and name) and starts it. */
export async function startChosenAccount(
  db: PrismaClient,
  args: { user: { id: string; name: string }; sessionId: string; type: AccountType; firstName?: string; lastName?: string; privateSignup?: boolean },
): Promise<StartResult> {
  if (args.firstName && args.lastName) await setUserName(db, args.user.id, { firstName: args.firstName, lastName: args.lastName });
  // A first choice is final (chooseAccountType keeps it); the onboarding follows what is stored. Privat only while
  // private sign-up is on (PRIVAT_TILMELDING), otherwise the company onboarding.
  const type = await chooseAccountType(db, args.user.id, args.type, args.privateSignup ?? privateSignupEnabled());
  if (type === "BUSINESS") return { redirectTo: ONBOARDING_PATH };
  const name = (await db.user.findUnique({ where: { id: args.user.id }, select: { name: true } }))?.name ?? args.user.name;
  const org = await createPersonalOrg(db, { id: args.user.id, name });
  await setActiveOrganization(db, args.sessionId, org.id);
  return { redirectTo: ONBOARDING_PATH, organizationId: org.id };
}

export const personNameInput = z.object({ firstName: z.string().trim().min(1).max(60), lastName: z.string().trim().min(1).max(60) });

/** Sets first and last name (and Better Auth's `name`). Used by the type and name steps, which ask for it. */
export async function setUserName(db: PrismaClient, userId: string, input: { firstName: string; lastName: string }): Promise<void> {
  const { firstName, lastName } = personNameInput.parse(input);
  await db.user.update({ where: { id: userId }, data: { firstName, lastName, name: `${firstName} ${lastName}` } });
}

export async function createPersonalOrg(db: PrismaClient, user: { id: string; name: string }): Promise<Organization> {
  return db.$transaction(async (tx) => {
    // Re-check inside the transaction so two concurrent /start requests cannot create two PERSONAL orgs.
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`personal-org:${user.id}`}))`;
    const existing = await tx.organization.findFirst({ where: { type: "PERSONAL", members: { some: { userId: user.id } } } });
    if (existing) return existing;
    const org = await tx.organization.create({
      data: { id: randomUUID(), name: user.name || "Personlig konto", slug: `p-${randomUUID()}`, type: "PERSONAL", seatLimit: 1 },
    });
    await tx.membership.create({ data: { id: randomUUID(), organizationId: org.id, userId: user.id, role: "OWNER" } });
    await writeAudit(tx, { action: "ORG_CREATED", actorUserId: user.id, organizationId: org.id, targetType: "organization", targetId: org.id, metadata: { type: "PERSONAL" } });
    return org;
  });
}

export const businessOrgInput = z.object({ name: z.string().trim().min(2, "Navnet skal være mindst 2 tegn").max(120) });

export async function createBusinessOrg(
  db: PrismaClient,
  args: { userId: string; sessionId: string; name: string; seats?: number },
): Promise<Organization> {
  const { name } = businessOrgInput.parse({ name: args.name });
  const seatLimit = Math.max(BUSINESS_MIN_SEATS, Math.floor(args.seats ?? BUSINESS_MIN_SEATS));
  const org = await db.$transaction(async (tx) => {
    const created = await tx.organization.create({
      data: { id: randomUUID(), name, slug: slugify(name), type: "BUSINESS", seatLimit },
    });
    await tx.membership.create({ data: { id: randomUUID(), organizationId: created.id, userId: args.userId, role: "OWNER" } });
    await writeAudit(tx, { action: "ORG_CREATED", actorUserId: args.userId, organizationId: created.id, targetType: "organization", targetId: created.id, metadata: { type: "BUSINESS" } });
    return created;
  });
  await setActiveOrganization(db, args.sessionId, org.id);
  return org;
}
