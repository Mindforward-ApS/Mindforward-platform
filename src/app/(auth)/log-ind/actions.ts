"use server";

import { cookies, headers } from "next/headers";
import { configuredSsoProviders } from "@/server/auth/sso";
import { redirect } from "next/navigation";
import { z } from "zod";
import { onboardingKind, type OnboardingKind } from "@/lib/config/onboarding";
import { serverEnv } from "@/lib/env";
import { privateSignupEnabled } from "@/server/orgs/private-signup";
import { allowedKind } from "@/server/orgs/start";
import { safeNextPath } from "@/lib/safe-next";
import { getAuth } from "@/server/auth/better-auth";
import { createPreviewSession, previewAccessAllowed } from "@/server/auth/preview-access";
import { PENDING_LOGIN_COOKIE, PENDING_LOGIN_MAX_AGE, sealPendingLogin, sendLoginCode } from "@/server/auth/login-code";
import { db } from "@/server/db";
import { logger } from "@/server/observability/logger";
import { requestMeta } from "@/server/security/request-meta";

// Public (pre-login) actions — allowlisted in tests/unit/authz-scan.test.ts. Rate-limited per email and IP
// (src/server/auth/login-code.ts + the emailOTP plugin config).

const nextPath = z
  .string()
  .optional()
  .transform((v) => safeNextPath(v) ?? undefined)
  .catch(undefined);

/** SSO comes back to /start; the Privat/Virksomhed choice from Opret konto rides along (?kind=), like the code flow. */
function callbackFor(next: string | undefined, kind?: OnboardingKind): string {
  const q = new URLSearchParams();
  if (kind) q.set("kind", kind);
  if (next) q.set("next", next);
  const qs = q.toString();
  return qs ? `/start?${qs}` : "/start";
}

const loginInput = z.object({ email: z.email().max(254), next: nextPath });

/** "Log ind": email → we send a 6-digit code → /tjek-mail, where it is typed. */
export async function requestLoginCode(formData: FormData) {
  const parsed = loginInput.safeParse({ email: formData.get("email"), next: formData.get("next") ?? undefined });
  if (!parsed.success) redirect("/log-ind?fejl=email");
  const email = parsed.data.email.trim().toLowerCase();
  const h = await headers();
  let result: Awaited<ReturnType<typeof sendLoginCode>>;
  try {
    result = await sendLoginCode(db(), getAuth().api, { email, ip: requestMeta(h).ip, headers: h });
  } catch (err) {
    logger.error("auth.login_code_failed", { err });
    redirect("/log-ind?fejl=generel");
  }
  if (!result.ok) redirect(`/log-ind?fejl=${result.error === "RATE_LIMITED" ? "rate" : "generel"}`);
  // Keep the address out of the URL: the code page reads it from a short-lived, sealed httpOnly cookie.
  (await cookies()).set(PENDING_LOGIN_COOKIE, sealPendingLogin({ email, next: parsed.data.next ?? null }, serverEnv().BETTER_AUTH_SECRET), {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    maxAge: PENDING_LOGIN_MAX_AGE,
    path: "/",
  });
  redirect("/tjek-mail");
}

const providerInput = z.object({ provider: z.enum(["microsoft", "google"]), next: nextPath, kind: onboardingKind.optional().catch(undefined) });

export async function signInWithProvider(formData: FormData) {
  const parsed = providerInput.safeParse({ provider: formData.get("provider"), next: formData.get("next") ?? undefined, kind: formData.get("kind") ?? undefined });
  if (!parsed.success) redirect("/log-ind?fejl=generel");
  // Privat only while private sign-up is on (PRIVAT_TILMELDING); /start stores the allowed type either way.
  const kind = allowedKind(parsed.data.kind, privateSignupEnabled());
  // Preview only (Marco 2026-12-11): Microsoft and Google go straight in as the demo user, so the whole way from the
  // sign-in page to the dashboard can be clicked through locally. Same two locks as /api/dev/adgang.
  if (previewAccessAllowed(serverEnv())) {
    const c = await createPreviewSession(db());
    (await cookies()).set(c.name, c.value, { httpOnly: true, sameSite: "lax", path: c.attributes.path ?? "/", expires: c.expiresAt });
    // From Opret konto the preview walks through the onboarding; from Log ind straight to the dashboard.
    redirect(formData.get("fra") === "opret" ? "/kom-i-gang?trin=tilgaengelighed" : (parsed.data.next ?? "/hjem"));
  }
  // A provider without client id/secret is never offered; a stale form gets the friendly error, not a crash.
  if (!configuredSsoProviders().includes(parsed.data.provider)) redirect("/log-ind?fejl=udbyder");
  let url: string | undefined;
  try {
    const res = await getAuth().api.signInSocial({ body: { provider: parsed.data.provider, callbackURL: callbackFor(parsed.data.next, kind) }, headers: await headers() });
    url = res.url;
  } catch (err) {
    logger.warn("auth.social_unavailable", { provider: parsed.data.provider, err });
  }
  redirect(url ?? "/log-ind?fejl=udbyder");
}
