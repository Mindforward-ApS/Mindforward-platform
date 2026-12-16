import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import type { MembershipRole } from "@/generated/prisma/client";
import { db } from "@/server/db";
import { ADMIN_ROLES, AuthzError, assertMembership, assertPlatformAdmin } from "./authz-core";
import { getAuth } from "./better-auth";

// Call one of these FIRST in every server action and route handler (CLAUDE.md "Sikkerhed").
// tests/unit/authz-scan.test.ts fails the build when an action or route skips them.

export { AuthzError } from "./authz-core";

export interface AuthContext {
  user: { id: string; email: string; name: string; emailVerified: boolean; image: string | null };
  session: { id: string; activeOrganizationId: string | null };
}

/** Better Auth's session plus our own columns: the stored profile photo and the two-factor state (one query). */
const rawSession = cache(async () => {
  const result = await getAuth().api.getSession({ headers: await headers() });
  if (!result) return null;
  const extra = await db().session.findUnique({
    where: { id: result.session.id },
    select: { twoFactorVerifiedAt: true, user: { select: { image: true, twoFactorEnabled: true, locale: true } } },
  });
  return { ...result, image: extra?.user.image ?? null, locale: extra?.user.locale ?? null, twoFactorPending: Boolean(extra?.user.twoFactorEnabled && !extra.twoFactorVerifiedAt) };
});

/** The signed-in user's saved language (User.locale), read in the same query as the session (speed, 2026-12-16: it
 *  was its own query before the whole page could render). Null when signed out or the second factor is missing. */
export const getSessionLocale = cache(async (): Promise<string | null> => {
  const result = await rawSession();
  return result && !result.twoFactorPending ? result.locale : null;
});

/** Once per request (React cache): the page, the sidebar, the top bar and the dashboard cards all ask (speed, 2026-12-09).
 *  A session whose user has two-factor on counts as signed out until the code is given (/log-ind/to-faktor). */
export const getAuthContext = cache(async (): Promise<AuthContext | null> => {
  const result = await rawSession();
  if (!result || result.twoFactorPending) return null;
  const { user, session } = result;
  return {
    user: { id: user.id, email: user.email, name: user.name, emailVerified: user.emailVerified, image: result.image },
    session: { id: session.id, activeOrganizationId: (session as { activeOrganizationId?: string | null }).activeOrganizationId ?? null },
  };
});

/** Signed in with the email code but the authenticator code is still missing (login step 2). */
export const getPendingTwoFactor = cache(async (): Promise<{ userId: string; sessionId: string; email: string } | null> => {
  const result = await rawSession();
  if (!result?.twoFactorPending) return null;
  return { userId: result.user.id, sessionId: result.session.id, email: result.user.email };
});

/** The membership row once per request; the role check stays in assertMembership's rules. */
const membershipOnce = cache((userId: string, organizationId: string) =>
  db().membership.findFirst({ where: { userId, organizationId, deactivatedAt: null, organization: { deletedAt: null } } }),
);
async function activeMembership(userId: string, organizationId: string, roles: readonly MembershipRole[]) {
  const membership = await membershipOnce(userId, organizationId);
  if (!membership || !roles.includes(membership.role)) throw new AuthzError(403, "FORBIDDEN");
  return membership;
}

export async function requireUser(): Promise<AuthContext> {
  const ctx = await getAuthContext();
  if (!ctx) throw new AuthzError(401, "UNAUTHENTICATED");
  return ctx;
}

export async function requireMembership(organizationId: string, roles: readonly MembershipRole[]) {
  const ctx = await requireUser();
  const membership = await assertMembership(db(), ctx.user.id, organizationId, roles);
  return { ...ctx, membership };
}

export async function requireOrgAdmin(organizationId: string) {
  return requireMembership(organizationId, ADMIN_ROLES);
}

/** Membership in the session's active organization. */
export async function requireActiveMembership(roles: readonly MembershipRole[]) {
  const ctx = await requireUser();
  const orgId = ctx.session.activeOrganizationId;
  if (!orgId) throw new AuthzError(403, "FORBIDDEN", "NO_ACTIVE_ORG");
  const membership = await activeMembership(ctx.user.id, orgId, roles);
  return { ...ctx, membership };
}

export async function requirePlatformAdmin(): Promise<AuthContext> {
  const ctx = await requireUser();
  await assertPlatformAdmin(db(), ctx.user.id, ctx.session.id);
  return ctx;
}
