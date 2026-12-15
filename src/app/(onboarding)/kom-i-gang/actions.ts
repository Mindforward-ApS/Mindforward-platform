"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { z } from "zod";
import type { FormState } from "@/components/admin/action-form";
import { PERSONAL_PLAN_CHOICES, START_PATHS, TEAM_SIZE_BANDS } from "@/lib/config/onboarding";
import { serverEnv } from "@/lib/env";

import { orgAdminErrorMessage } from "@/server/admin/context";
import { requireActiveMembership, requireUser } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { getAuth } from "@/server/auth/better-auth";
import { db } from "@/server/db";
import { logger } from "@/server/observability/logger";
import {
  completeOnboarding,
  isTrackSlug,
  loadOnboarding,
  OnboardingError,
  saveCompany,
  savePersonalPlan,
  saveStartPath,
  saveTrack,
  TRACK_SLUGS,
} from "@/server/onboarding/service";
import { createJoinLink, inviteByEmail } from "@/server/orgs/invitations";
import { savePreferences } from "@/server/lessonflow/service";
import { findStilling } from "@/lib/stillinger";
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

const companyInput = z.object({ name: z.string().trim().min(2).max(120), band: z.enum(TEAM_SIZE_BANDS) });

/** Erhverv: creates the company (user = OWNER) or updates it on a second visit. */
export async function saveCompanyStep(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const ctx = await requireUser();
  const parsed = companyInput.safeParse({ name: formData.get("name"), band: formData.get("band") });
  if (!parsed.success) return { error: (await getT()).onboarding.company.errors.invalid };
  // TODO(billing): SIZE_10_PLUS (volume tiers) and ENTERPRISE (over 25, kontakt os) have no Stripe price/flow yet — recorded only.
  await saveCompany(db(), { userId: ctx.user.id, sessionId: ctx.session.id, activeOrganizationId: ctx.session.activeOrganizationId, name: parsed.data.name, band: parsed.data.band });
  redirect("/kom-i-gang?trin=inviter");
}

async function teamAdmin() {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  const org = await db().organization.findUniqueOrThrow({ where: { id: ctx.membership.organizationId }, select: { type: true } });
  if (org.type !== "BUSINESS") throw new OnboardingError("WRONG_ORG_TYPE");
  return { ctx, scope: { organizationId: ctx.membership.organizationId, actorUserId: ctx.user.id } };
}

/** "Send N invitationer": the existing invitation system (DPA + seat rules apply), role LEARNER. */
export async function inviteTeam(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const { scope } = await teamAdmin();
  const raw = z.string().max(20_000).catch("").parse(formData.get("emails") ?? "");
  const h = await headers();
  try {
    await inviteByEmail(
      db(),
      async (email, role) => {
        const inv = await getAuth().api.createInvitation({ headers: h, body: { email, role, organizationId: scope.organizationId } });
        return { id: inv.id };
      },
      { ...scope, raw, role: "LEARNER" },
    );
  } catch (err) {
    const message = orgAdminErrorMessage(err);
    if (message) return { error: message };
    logger.warn("onboarding.invite_failed", { err });
    return { error: (await getT()).orgAdmin.errors.generic };
  }
  redirect("/kom-i-gang?trin=job");
}

/** "Lav et link": the org's join link (shown once; only its hash is stored). */
export async function makeInviteLink(_prev: FormState | null): Promise<FormState> {
  const { scope } = await teamAdmin();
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
  if (!ctx.session.activeOrganizationId) redirect("/kom-i-gang?trin=firma&type=virksomhed");
  const o = await loadOnboarding(db(), { userId: ctx.user.id, organizationId: ctx.session.activeOrganizationId });
  redirect(o.role === "privat" ? "/kom-i-gang?trin=medlemskab" : o.role === "virksomhed" ? "/kom-i-gang?trin=firma" : "/kom-i-gang?trin=job");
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
  redirect(formData.get("fra") === "indstillinger" ? "/konto?fane=laering" : "/kom-i-gang?trin=start");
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
  redirect("/kom-i-gang?trin=vaerktoej");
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
  if (o.profile?.startPath === "PLACEMENT_TEST") redirect(`/niveautest/${slug}?fra=kom-i-gang`);
  redirect("/kom-i-gang?trin=laering");
}

/** "Gå til dashboardet" (Marco 2026-12-11): marks the onboarding done and opens the dashboard. */
export async function finishOnboarding() {
  const { owner } = await member();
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
  redirect("/hjem");
}
