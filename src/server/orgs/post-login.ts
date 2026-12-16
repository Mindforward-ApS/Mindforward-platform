import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { serverEnv } from "@/lib/env";
import { PREVIEW_DEMO_EMAIL } from "@/lib/avatar";
import { safeNextPath } from "@/lib/safe-next";
import { getWorkProfile } from "@/server/connectors/service";
import { logger } from "@/server/observability/logger";
import { claimPlacement } from "@/server/placement/service";
import { needsOnboarding } from "@/server/onboarding/service";
import { ONBOARDING_PATH, runStart } from "./service";
import { needsProfile } from "./start";

// Where a user goes right after signing in (SSO callback /start and the email-code form share this): choose or
// create the organization context, claim an anonymous placement result, then pick the landing page.

export interface PostLoginArgs {
  user: { id: string; email: string; name: string };
  sessionId: string;
  activeOrganizationId: string | null;
  next: string | null;
  placementToken: string | null;
}

export async function resolvePostLogin(db: PrismaClient, args: PostLoginArgs): Promise<{ target: string; placementConsumed: boolean }> {
  const next = safeNextPath(args.next);
  const { redirectTo, organizationId } = await runStart(db, { user: args.user, sessionId: args.sessionId, activeOrganizationId: args.activeOrganizationId, next });
  let target = redirectTo === "/konto" && next ? next : redirectTo;

  let claimed = false;
  if (args.placementToken && organizationId) {
    try {
      claimed = Boolean(await claimPlacement(db, { token: args.placementToken, userId: args.user.id, organizationId }));
    } catch (err) {
      logger.error("placement.claim_failed", { err });
    }
    if (claimed && target === "/konto") target = "/hjem";
  }
  // Signed-in home is /hjem (Marco 14 Oct 2026); runStart keeps "/konto" as its generic "you're in" target.
  if (target === "/konto") target = "/hjem";
  // A started but unfinished onboarding continues where it stopped (audit 15 Dec: a half-done business sign-up landed
  // on /hjem as a private user). Invitations and join links (?next=) go first; they lead into the onboarding themselves.
  if (target === "/hjem" && organizationId && !next && args.user.email !== PREVIEW_DEMO_EMAIL && (await needsOnboarding(db, { userId: args.user.id, organizationId }))) target = ONBOARDING_PATH;
  // Work profile (industry → connector recommendations): once, skippable, behind PROFILE_STEP_AFTER_LOGIN.
  if (target === "/hjem" && organizationId && serverEnv().PROFILE_STEP_AFTER_LOGIN) {
    if (needsProfile(await getWorkProfile(db, { userId: args.user.id, organizationId }))) target = "/profil/virksomhed";
  }
  return { target, placementConsumed: Boolean(args.placementToken && organizationId) };
}
