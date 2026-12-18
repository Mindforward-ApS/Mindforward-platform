"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { z } from "zod";
import type { FormState } from "@/components/admin/action-form";
import { PERSONAL_PLAN_CHOICES, START_PATHS, onboardingKind, seatChoice } from "@/lib/config/onboarding";
import { serverEnv } from "@/lib/env";

import { orgAdminErrorMessage } from "@/server/admin/context";
import { requireActiveMembership, requireUser } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { getAuth } from "@/server/auth/better-auth";
import { db } from "@/server/db";
import { logger } from "@/server/observability/logger";
import { needsFirstLoginInfo } from "@/server/admin/first-login";
import { accountTypeOf, allowedAccountType, allowedKind } from "@/server/orgs/start";
import { privateSignupEnabled } from "@/server/orgs/private-signup";
import { personNameInput, setUserName, startChosenAccount } from "@/server/orgs/service";
import {
  completeOnboarding,
  isTrackSlug,
  loadOnboarding,
  OnboardingError,
  saveCompany,
  slugOfTrack,
  savePersonalPlan,
  saveStartPath,
  saveTrack,
  TRACK_SLUGS,
} from "@/server/onboarding/service";
import { createJoinLink, inviteByEmail } from "@/server/orgs/invitations";
import { savePreferences } from "@/server/lessonflow/service";
import { brancheForDb07, findStilling, stillingName } from "@/lib/stillinger";
import { cachedLookup, CVR_PATTERN } from "@/server/connectors/lookup";
import { CVR_LOOKUP_LIMIT, lookupProvider } from "@/server/connectors/service";
import { consumeRateLimit } from "@/server/security/rate-limit";
import { getLocale, getT } from "@/server/i18n/locale";
import { sendWelcomeEmail } from "@/server/onboarding/welcome";

// Onboarding steps after sign-in (approved preview, Marco 11 Nov 2026). Every action authenticates first and
// writes only to the caller's own membership (organization from the session, never from the form).

const MEMBERS = ["OWNER", "ADMIN", "LEARNER"] as const;
const optionalEmail = z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.email().max(254).optional());

async function member() {
  const ctx = await requireActiveMembership(MEMBERS);
  return { ctx, owner: { userId: ctx.user.id, organizationId: ctx.membership.organizationId } };
}

const membershipInput = z.object({ plan: z.enum(PERSONAL_PLAN_CHOICES), friendEmail: optionalEmail, studentEmail: optionalEmail });

export async function saveMembership(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const { owner } = await member();
  // No private memberships while private sign-up is off (PRIVAT_TILMELDING).
  if (!privateSignupEnabled()) redirect("/kom-i-gang?trin=job");
  const t = (await getT()).onboarding.membership.errors;
  const parsed = membershipInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues.some((i) => i.path[0] === "plan") ? t.choose : formData.get("plan") === "FRIEND" ? t.friendEmail : t.studentEmail };
  const { plan, friendEmail, studentEmail } = parsed.data;
  if (plan === "FRIEND" && !friendEmail) return { error: t.friendEmail };
  if (plan === "STUDENT" && !studentEmail) return { error: t.studentEmail };
  try {
    // TODO(billing): FRIEND and STUDENT have no Stripe price yet — the choice is recorded only (see docs/OPEN-QUESTIONS.md).
    await savePersonalPlan(db(), owner, { plan, friendEmail: friendEmail ?? null, studentEmail: studentEmail ?? null });
  } catch (err) {
    if (err instanceof OnboardingError) return { error: (await getT()).onboarding.signup.errors.generic };
    throw err;
  }
  redirect("/kom-i-gang?trin=job");
}

const companyInput = z.object({ name: z.string().trim().min(2).max(120) });

export type CvrLookup = { kind: "found"; name: string; industry: string | null } | { kind: "not-found" | "unavailable" };

/**
 * "Om jeres virksomhed": the CVR number fetches the company's name and main industry from the CVR register
 * (Marco 2026-12-18). The industry is ours when the code matches one of our brancher, otherwise the register's own text.
 */
export async function lookupCvrStep(raw: string): Promise<CvrLookup> {
  const ctx = await requireUser();
  const cvr = String(raw).replace(/\D/g, "");
  if (!CVR_PATTERN.test(cvr)) return { kind: "not-found" };
  const provider = lookupProvider();
  if (!provider) return { kind: "unavailable" };
  const rl = await consumeRateLimit(db(), `cvr:user:${ctx.user.id}`, CVR_LOOKUP_LIMIT);
  if (!rl.allowed) return { kind: "unavailable" };
  const company = await cachedLookup(db(), provider, cvr);
  if (!company) return { kind: "not-found" };
  const branche = brancheForDb07(company.industryCode);
  return { kind: "found", name: company.name, industry: branche ? stillingName(branche.name, await getLocale()) : (company.industryText ?? null) };
}

/**
 * Erhverv: creates the company (user = OWNER) or updates it on a second visit. The licence count sets
 * Organization.seatLimit (min. 5). Then the company's tool, before any invitation (Marco 2026-12-16).
 */
export async function saveCompanyStep(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const ctx = await requireUser();
  const parsed = companyInput.safeParse({ name: formData.get("name") });
  const seats = seatChoice(formData.get("seats"));
  if (!parsed.success || !seats) return { error: (await getT()).onboarding.company.errors.invalid };
  // A private account never turns into a company here: only a Virksomhed sign-up (or an existing company) gets this step.
  const user = await db().user.findUnique({ where: { id: ctx.user.id }, select: { signupAccountType: true } });
  if (!ctx.session.activeOrganizationId && allowedAccountType(user?.signupAccountType ?? null, privateSignupEnabled()) === "PERSONAL") redirect("/start");
  // TODO(billing): SIZE_10_PLUS (volume tiers) and ENTERPRISE (over 25, kontakt os) have no Stripe price/flow yet — recorded only.
  // The CVR number is optional: sign-up must also work when the register is down or the company has none yet.
  const cvr = String(formData.get("cvr") ?? "").replace(/\D/g, "");
  await saveCompany(db(), { userId: ctx.user.id, sessionId: ctx.session.id, activeOrganizationId: ctx.session.activeOrganizationId, name: parsed.data.name, band: seats.band, seats: seats.seats, cvr: CVR_PATTERN.test(cvr) ? cvr : null });
  redirect("/kom-i-gang?trin=vaerktoej");
}

const typeInput = z.object({ kind: onboardingKind });

/**
 * "Hvem skal bruge Mindforward?" for a signed-in user without an organization and without a choice (e.g. "Log ind"
 * with a new email, or Google/Microsoft without a choice). Asks the name too when it is missing, so nobody ends up as
 * a nameless account. The choice is stored on the user and decides the one organization they get.
 */
export async function saveAccountType(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const ctx = await requireUser();
  const t = (await getT()).onboarding.account.errors;
  const kind = typeInput.safeParse({ kind: formData.get("kind") });
  if (!kind.success) return { error: t.chooseType };
  const user = await db().user.findUniqueOrThrow({ where: { id: ctx.user.id }, select: { firstName: true, name: true } });
  const hasName = Boolean(user.firstName?.trim() || user.name.trim());
  const name = personNameInput.safeParse({ firstName: formData.get("firstName"), lastName: formData.get("lastName") });
  if (!hasName && !name.success) return { error: t.name };
  // Only Virksomhed while private sign-up is off (PRIVAT_TILMELDING); a posted "privat" is not trusted.
  const type = accountTypeOf(allowedKind(kind.data.kind, privateSignupEnabled()));
  if (!type) return { error: t.chooseType };
  const { redirectTo } = await startChosenAccount(db(), {
    user: { id: ctx.user.id, name: user.name },
    sessionId: ctx.session.id,
    type,
    ...(!hasName && name.success ? name.data : {}),
  });
  redirect(redirectTo);
}

/** Medarbejder: first and last name (an invited colleague who signed in with only an email). */
export async function saveName(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const { owner } = await member();
  const name = personNameInput.safeParse({ firstName: formData.get("firstName"), lastName: formData.get("lastName") });
  if (!name.success) return { error: (await getT()).onboarding.account.errors.name };
  await setUserName(db(), owner.userId, name.data);
  redirect("/kom-i-gang?trin=tilgaengelighed");
}

async function teamAdmin() {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  const org = await db().organization.findUniqueOrThrow({ where: { id: ctx.membership.organizationId }, select: { type: true, defaultTrackId: true } });
  if (org.type !== "BUSINESS") throw new OnboardingError("WRONG_ORG_TYPE");
  return { ctx, defaultTrackId: org.defaultTrackId, scope: { organizationId: ctx.membership.organizationId, actorUserId: ctx.user.id } };
}

/** "Send N invitationer": the existing invitation system (DPA + seat rules apply), role LEARNER. */
export async function inviteTeam(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const { scope, defaultTrackId } = await teamAdmin();
  // Colleagues get the company's tool, so it is chosen first (Marco 2026-12-16).
  if (!defaultTrackId) return { error: (await getT()).onboarding.account.toolFirst };
  const raw = z.string().max(20_000).catch("").parse(formData.get("emails") ?? "");
  const h = await headers();
  try {
    await inviteByEmail(
      db(),
      async (email, role) => {
        const inv = await getAuth().api.createInvitation({ headers: h, body: { email, role, organizationId: scope.organizationId } });
        return { id: inv.id };
      },
      { ...scope, raw, role: "LEARNER", trackId: defaultTrackId },
    );
  } catch (err) {
    const message = orgAdminErrorMessage(err);
    if (message) return { error: message };
    logger.warn("onboarding.invite_failed", { err });
    return { error: (await getT()).orgAdmin.errors.generic };
  }
  redirect("/kom-i-gang?trin=start");
}

/** "Lav et link": the org's join link (shown once; only its hash is stored). */
export async function makeInviteLink(_prev: FormState | null): Promise<FormState> {
  const { scope, defaultTrackId } = await teamAdmin();
  if (!defaultTrackId) return { error: (await getT()).onboarding.account.toolFirst };
  try {
    const token = await createJoinLink(db(), scope);
    return { ok: (await getT()).orgAdmin.link.created, detail: `${serverEnv().APP_URL}/deltag/${token}` };
  } catch (err) {
    return { error: orgAdminErrorMessage(err) ?? (await getT()).orgAdmin.errors.generic };
  }
}

const on = (formData: FormData, k: string) => formData.get(k) === "on";

/** Tilgængelighed: the platform's accessibility settings (the same as the panel), then membership or company. */
export async function saveAccessibility(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const ctx = await requireUser();
  await savePreferences(db(), ctx.user.id, { largeText: on(formData, "largeText"), highContrast: on(formData, "highContrast"), dyslexia: on(formData, "dyslexia"), calm: on(formData, "calm") });
  if (!ctx.session.activeOrganizationId) {
    // No organization yet: only a Virksomhed sign-up continues to "Om jeres virksomhed"; anyone else goes via /start.
    const user = await db().user.findUnique({ where: { id: ctx.user.id }, select: { signupAccountType: true } });
    redirect(allowedAccountType(user?.signupAccountType ?? null, privateSignupEnabled()) === "BUSINESS" ? "/kom-i-gang?trin=firma" : "/start");
  }
  const o = await loadOnboarding(db(), { userId: ctx.user.id, organizationId: ctx.session.activeOrganizationId });
  // No membership step while private sign-up is off (PRIVAT_TILMELDING): an existing private account goes on to Dit job.
  const privat = privateSignupEnabled() ? "/kom-i-gang?trin=medlemskab" : "/kom-i-gang?trin=job";
  redirect(o.role === "privat" ? privat : o.role === "virksomhed" ? "/kom-i-gang?trin=firma" : "/kom-i-gang?trin=job");
}

/** Dit job (Marco 2026-12-12): branche and stilling, which tailor the Playbook and the examples. */
export async function saveJob(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const { owner } = await member();
  const stilling = findStilling(z.string().max(120).catch("").parse(formData.get("stilling") ?? ""));
  if (!stilling) return { error: (await getT()).practice.onboardingPage.errors.job };
  await db().onboardingProfile.upsert({
    where: { organizationId_userId: owner },
    create: { ...owner, brancheSlug: stilling.branche.slug, stillingSlug: stilling.slug },
    update: { brancheSlug: stilling.branche.slug, stillingSlug: stilling.slug },
  });
  if (formData.get("fra") === "indstillinger") redirect("/konto?fane=laering");
  // A company's admin invites colleagues right after their own job (Marco 2026-12-18).
  redirect((await loadOnboarding(db(), owner)).role === "virksomhed" ? "/kom-i-gang?trin=inviter" : "/kom-i-gang?trin=start");
}

const learnInput = z.object({ format: z.enum(["read", "listen"]), depth: z.enum(["bullets", "short", "long"]) });

/** Sådan lærer du bedst: learn format and reading depth, then the plan. */
export async function saveLearning(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const ctx = await requireUser();
  const parsed = learnInput.safeParse({ format: formData.get("format"), depth: formData.get("depth") });
  if (!parsed.success) return { error: (await getT()).practice.onboardingPage.errors.learn };
  await savePreferences(db(), ctx.user.id, { learnFormat: parsed.data.format, readDepth: parsed.data.depth });
  redirect("/kom-i-gang?trin=plan");
}

export async function saveStart(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const { owner } = await member();
  const path = z.enum(START_PATHS).safeParse(formData.get("path"));
  if (!path.success) return { error: (await getT()).onboarding.start.errors.choose };
  await saveStartPath(db(), owner, path.data);
  // The tool may already be known (a company's own choice, or the company's tool for an employee).
  const o = await loadOnboarding(db(), owner);
  const slug = o.trackKey ? slugOfTrack(o.trackKey) : null;
  if (!slug) redirect("/kom-i-gang?trin=vaerktoej");
  if (path.data === "PLACEMENT_TEST" && !o.hasPlacementForTrack) redirect(`/niveautest/${slug}?fra=kom-i-gang`);
  redirect("/kom-i-gang?trin=laering");
}

/** Tool → TrackEnrollment. With "Tag niveautesten" the existing test for that track comes next. */
export async function saveTool(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const { owner } = await member();
  const slug = formData.get("track");
  if (!isTrackSlug(slug)) return { error: (await getT()).onboarding.tool.errors.choose };
  try {
    await saveTrack(db(), owner, TRACK_SLUGS[slug]);
  } catch (err) {
    if (err instanceof OnboardingError) return { error: (await getT()).onboarding.tool.errors.choose };
    throw err;
  }
  const o = await loadOnboarding(db(), owner);
  // A company chooses its tool before the admin's job, inviting colleagues and the starting point.
  if (o.role === "virksomhed" && !o.profile?.startPath) redirect("/kom-i-gang?trin=job");
  if (o.profile?.startPath === "PLACEMENT_TEST") redirect(`/niveautest/${slug}?fra=kom-i-gang`);
  redirect("/kom-i-gang?trin=laering");
}

/** "Gå til dashboardet" (Marco 2026-12-11): marks the onboarding done and opens the dashboard. */
export async function finishOnboarding() {
  const { owner, ctx } = await member();
  await completeOnboarding(db(), owner);
  // Welcome mail (SERVICE), once per person ever (idempotency key per user). Sent after the response so the
  // dashboard opens at once; a failed send is logged and retried the next time the onboarding is finished.
  const locale = await getLocale();
  after(async () => {
    try {
      await sendWelcomeEmail(db(), owner, { appUrl: serverEnv().APP_URL, locale });
    } catch (err) {
      logger.error("onboarding.welcome_email_failed", { err });
    }
  });
  // An employee then sees the first-login data information once (docs/10 § 1.6), after their own onboarding.
  redirect(ctx.membership.role === "LEARNER" && (await needsFirstLoginInfo(db(), owner.userId, owner.organizationId)) ? "/konto/data-info" : "/hjem");
}
