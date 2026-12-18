import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { A11yForm, CompanyForm, InviteForm, JobForm, LearnForm, MembershipForm, StartForm, ToolForm } from "@/components/onboarding/forms";
import { OnboardingFrame } from "@/components/onboarding/frame";
import { PRIMARY_CLASS, SoftNote } from "@/components/onboarding/parts";
import { BrandIcon } from "@/components/ui/brand-icon";
import {
  formatKroner,
  isPostAuthStep,
  onboardingPrices,
  onboardingSteps,
  progressPct,
  sideSteps,
  type OnboardingKind,
  type OnboardingRole,
  type StepId,
} from "@/lib/config/onboarding";
import { serverEnv } from "@/lib/env";
import { billingEnabled } from "@/server/billing/enabled";
import { privateSignupEnabled } from "@/server/orgs/private-signup";
import { allowedAccountType } from "@/server/orgs/start";

import { requireUser } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { applyCompanyTool, loadOnboarding, nextStepFor, OnboardingError, slugOfTrack, type OnboardingContext } from "@/server/onboarding/service";
import { AccountTypeForm, NameForm } from "@/components/onboarding/account-forms";
import { brancheForDb07 } from "@/lib/stillinger";
import { knownIndustryCode } from "@/server/connectors/lookup";
import { finishOnboarding, inviteTeam, makeInviteLink, saveAccessibility, lookupCvrStep, saveAccountType, saveCompanyStep, saveJob, saveLearning, saveMembership, saveName, saveStart, saveTool } from "./actions";
import { getPreferences } from "@/server/lessonflow/service";
import { kursus, TOOL_NAME, type Tool } from "@/server/kurser/catalog";
import { getLocale, getT } from "@/server/i18n/locale";
import { format } from "@/lib/i18n";

// Onboarding after the code (approved preview, Marco 11 Nov 2026): one question per screen with a progress bar.
// The step comes from ?trin= but never jumps past the first unanswered step; answers are prefilled when going back.

type Search = { trin?: string; type?: string };

function kindOf(role: OnboardingRole): OnboardingKind {
  return role === "privat" ? "privat" : "virksomhed";
}

function hrefFor(step: StepId) {
  return `/kom-i-gang?trin=${step}`;
}

/** The previous screen inside the signed-in part (sign-up, code and the external test are not revisited). */
function backFor(steps: StepId[], step: StepId): string | null {
  const visible: StepId[] = steps.filter((s) => s !== "tilmeld" && s !== "kode" && s !== "test" && s !== "velkommen");
  const i = visible.indexOf(step);
  const prev = i > 0 ? visible[i - 1] : undefined;
  return prev ? hrefFor(prev) : null;
}

async function Content({ searchParams }: { searchParams: Promise<Search> }) {
  const ctx = await guardPage(() => requireUser(), "/kom-i-gang");
  const sp = await searchParams;
  const m = await getT();
  const t = m.onboarding;
  const pg = m.practice.onboardingPage;

  let o: OnboardingContext | null = null;
  if (ctx.session.activeOrganizationId) {
    try {
      o = await loadOnboarding(db(), { userId: ctx.user.id, organizationId: ctx.session.activeOrganizationId });
    } catch (err) {
      if (!(err instanceof OnboardingError)) throw err;
    }
  }
  // An employee in a company that has chosen its tool gets it at once (Marco 2026-12-16); no tool step for them.
  if (o?.role === "medarbejder" && !o.trackKey && o.companyTrackKey && ctx.session.activeOrganizationId) {
    const owner = { userId: ctx.user.id, organizationId: ctx.session.activeOrganizationId };
    if (await applyCompanyTool(db(), owner)) o = await loadOnboarding(db(), owner);
  }

  // No organization yet. The choice made at sign-up is stored on the user (not in a cookie or the URL), so a reload,
  // leaving and logging in again later all continue the same way: Virksomhed → the company is created on "Om jeres
  // virksomhed"; Privat → /start creates the private account; nothing chosen → ask first (never a private account).
  // PRIVAT_TILMELDING off (Marco 2026-12-16: "Vi skal kun have erhverv indtil videre"): only the company path, and a
  // Privat stored before the switch continues as a company too.
  const privateSignup = privateSignupEnabled();
  const noOrg = !o;
  if (noOrg) {
    const u = await db().user.findUnique({ where: { id: ctx.user.id }, select: { signupAccountType: true, firstName: true, name: true } });
    const chosen = allowedAccountType(u?.signupAccountType ?? null, privateSignup);
    if (chosen === "PERSONAL") redirect("/start");
    if (!chosen) {
      return (
        <OnboardingFrame kind={privateSignup ? null : "virksomhed"} pct={0} title={privateSignup ? t.type.title : t.type.titleBusinessOnly} lead={privateSignup ? t.type.lead : t.type.leadBusinessOnly}>
          <AccountTypeForm t={t} askName={!(u?.firstName?.trim() || u?.name.trim())} businessOnly={!privateSignup} action={saveAccountType} />
        </OnboardingFrame>
      );
    }
  }

  const role: OnboardingRole = o?.role ?? "virksomhed";
  const kind = kindOf(role);
  const path = o?.profile?.startPath ?? null;
  const opts = { companyTool: o?.role === "medarbejder" && Boolean(o.companyTrackKey), membership: privateSignup };
  const steps = onboardingSteps(role, path, opts);
  const open: StepId = o ? nextStepFor(o, privateSignup) : "firma";
  const requested = isPostAuthStep(sp.trin) && steps.includes(sp.trin) ? sp.trin : open;
  // Never past the first open step ("velkommen" and "inviter" are always reachable before it).
  let step: StepId = steps.indexOf(requested) <= steps.indexOf(open) || requested === "inviter" ? requested : open;
  if (step === "velkommen") step = role === "medarbejder" ? "navn" : "tilgaengelighed";
  if (noOrg && step !== "tilgaengelighed") step = "firma";
  if (step === "inviter" && (noOrg || role !== "virksomhed")) step = open;
  if (step === "test" && o?.trackKey) redirect(`/niveautest/${slugOfTrack(o.trackKey) ?? ""}?fra=kom-i-gang`);

  const frame = { kind, pct: progressPct(role, step, path, opts), backHref: backFor(steps, step), steps: sideSteps(role, path, step, await getLocale(), opts) };

  switch (step) {
    case "navn": {
      const u = await db().user.findUnique({ where: { id: ctx.user.id }, select: { firstName: true, lastName: true, name: true } });
      const [first = "", ...rest] = (u?.name ?? "").trim().split(/\s+/);
      return (
        <OnboardingFrame {...frame} title={t.account.nameTitle} lead={t.account.nameLead}>
          <NameForm t={t} initial={{ firstName: u?.firstName ?? first, lastName: u?.lastName ?? rest.join(" ") }} action={saveName} />
        </OnboardingFrame>
      );
    }
    case "tilgaengelighed": {
      const p = await getPreferences(db(), ctx.user.id);
      return (
        <OnboardingFrame {...frame} title={pg.a11yTitle} lead={pg.a11yLead}>
          <A11yForm initial={{ largeText: p.largeText, highContrast: p.highContrast, dyslexia: p.dyslexia, calm: p.calm }} action={saveAccessibility} />
        </OnboardingFrame>
      );
    }
    case "job": {
      const orgId = ctx.session.activeOrganizationId;
      const p = orgId ? await db().onboardingProfile.findUnique({ where: { organizationId_userId: { userId: ctx.user.id, organizationId: orgId } }, select: { brancheSlug: true, stillingSlug: true } }) : null;
      // The company's industry from CVR ("Om jeres virksomhed") is preselected, for the owner and for every colleague.
      const org = orgId && !p?.brancheSlug ? await db().organization.findUnique({ where: { id: orgId }, select: { cvr: true } }) : null;
      const companyBranche = brancheForDb07(await knownIndustryCode(db(), org?.cvr))?.slug;
      return (
        <OnboardingFrame {...frame} title={pg.jobTitle} lead={pg.jobLead}>
          <JobForm initial={{ branche: p?.brancheSlug ?? companyBranche ?? "", stilling: p?.stillingSlug ?? "" }} action={saveJob} />
        </OnboardingFrame>
      );
    }
    case "laering": {
      const p = await getPreferences(db(), ctx.user.id);
      return (
        <OnboardingFrame {...frame} title={pg.learnTitle} lead={pg.learnLead}>
          <LearnForm initial={{ format: p.learnFormat === "listen" ? "listen" : "read", depth: p.readDepth }} action={saveLearning} />
        </OnboardingFrame>
      );
    }
    case "medlemskab": {
      const p = onboardingPrices.personal;
      return (
        <OnboardingFrame {...frame} title={t.membership.title} lead={t.membership.lead}>
          <MembershipForm
            t={t.membership}
            continueLabel={t.continue}
            // No prices while billing is off (Marco 2026-12-16: testers have free access).
            prices={billingEnabled() ? { single: formatKroner(p.SINGLE.totalOre), friend: formatKroner(p.FRIEND.totalOre), friendEach: formatKroner(p.FRIEND.perPersonOre), student: formatKroner(p.STUDENT.totalOre) } : null}
            initial={{ plan: o?.profile?.personalPlan ?? "", friendEmail: o?.profile?.friendEmail ?? "", studentEmail: o?.profile?.studentEmail ?? "" }}
            action={saveMembership}
          />
        </OnboardingFrame>
      );
    }
    case "firma": {
      const p = onboardingPrices.team;
      return (
        <OnboardingFrame {...frame} backHref={noOrg ? null : frame.backHref} title={t.company.title} lead={billingEnabled() ? t.company.lead : t.company.leadFree}>
          <CompanyForm
            t={t.company}
            continueLabel={t.continue}
            prices={billingEnabled() ? { small: formatKroner(p.SIZE_1_9.perUserOre), large: formatKroner(p.SIZE_10_PLUS.perUserOre) } : null}
            initial={{
              name: o?.orgType === "BUSINESS" ? o.organizationName : "",
              cvr: o?.orgType === "BUSINESS" ? (o.organizationCvr ?? "") : "",
              band: o?.profile?.teamSizeBand ?? "",
              ...(o?.orgType === "BUSINESS" && o.profile?.teamSizeBand ? { seats: o.profile.teamSizeBand === "ENTERPRISE" ? "25+" : String(o.seatLimit) } : {}),
            }}
            action={saveCompanyStep}
            lookup={lookupCvrStep}
          />
        </OnboardingFrame>
      );
    }
    case "inviter": {
      const org = await db().organization.findUniqueOrThrow({ where: { id: ctx.session.activeOrganizationId ?? "" }, select: { dpaAcceptedAt: true, defaultTrackId: true } });
      // Colleagues get the company's tool, so it must be chosen before anyone is invited (Marco 2026-12-16).
      const hasTool = Boolean(org.defaultTrackId);
      const canInvite = Boolean(org.dpaAcceptedAt) && hasTool;
      const isOwner = o?.membershipRole === "OWNER";
      return (
        <OnboardingFrame {...frame} title={t.invite.title} lead={t.invite.lead}>
          <InviteForm
            t={t.invite}
            canInvite={canInvite}
            // The data processing agreement must be accepted before the first invitation (docs/10 § 1.2).
            dpaNotice={
              !hasTool ? (
                <SoftNote>
                  {t.account.toolFirst}{" "}
                  <Link href={hrefFor("vaerktoej")} className="font-semibold text-web-ink underline">
                    {t.account.toolFirstLink}
                  </Link>
                </SoftNote>
              ) : (
              <SoftNote>
                {(await getT()).orgAdmin.invite.dpaRequired}{" "}
                {isOwner && (
                  <Link href="/virksomhed/databehandleraftale?fra=kom-i-gang" className="font-semibold text-web-ink underline">
                    {t.invite.dpaLink}
                  </Link>
                )}
              </SoftNote>
              )
            }
            action={inviteTeam}
            linkAction={makeInviteLink}
            skipHref={hrefFor("start")}
            linkPlaceholder={`${new URL(serverEnv().APP_URL).host}/deltag/…`}
          />
        </OnboardingFrame>
      );
    }
    case "start":
      return (
        <OnboardingFrame {...frame} title={t.start.title} lead={t.start.lead}>
          <StartForm t={t.start} continueLabel={t.continue} initial={o?.profile?.startPath ?? ""} action={saveStart} />
        </OnboardingFrame>
      );
    case "vaerktoej": {
      // The owner chooses for the whole company; an employee only when the company has not chosen (said so plainly).
      const lead = role === "privat" ? t.tool.leadPrivat : role === "medarbejder" ? format(t.account.toolLeadEmployee, { company: o?.organizationName ?? "" }) : t.account.toolLeadOwner;
      const active = await db().track.findMany({ where: { isActive: true, key: { in: ["CHATGPT", "COPILOT", "CLAUDE"] } }, select: { key: true } });
      const order = ["chatgpt", "copilot", "claude"] as const;
      const tools = order.filter((s) => active.some((a) => slugOfTrack(a.key) === s)).map((slug) => ({ slug, name: t.tool.names[slug] }));
      return (
        <OnboardingFrame {...frame} title={role === "virksomhed" ? t.account.toolTitleOwner : t.tool.title} lead={lead}>
          <ToolForm t={t.tool} tools={tools} lead={lead} initial={o?.trackKey ? (slugOfTrack(o.trackKey) ?? "") : ""} action={saveTool} continueLabel={t.continue} />
        </OnboardingFrame>
      );
    }
    default: {
      // "plan" — Du er klar! (Marco 2026-12-11): the tool and the first modules in the order of Kurser, then the
      // dashboard.
      if (!o) redirect(hrefFor("firma"));
      const tool = o.trackKey ? slugOfTrack(o.trackKey) : null;
      const intro = tool ? kursus(tool) : null;
      const forstaa = kursus("forstaa-ai");
      const first = [
        ...(intro?.modules[0] ? [{ title: intro.modules[0].title, label: format(pg.moduleLabel, { course: TOOL_NAME[tool as Tool], n: 1 }) }] : []),
        ...(forstaa?.modules.slice(0, 2).map((m, i) => ({ title: m.title, label: format(pg.moduleLabel, { course: pg.understandAi, n: i + 1 }) })) ?? []),
      ];
      const name = (await db().user.findUnique({ where: { id: ctx.user.id }, select: { firstName: true, name: true } }));
      const who = name?.firstName || name?.name.split(" ")[0] || "";
      return (
        <OnboardingFrame {...frame} title={who ? format(pg.planReadyName, { name: who }) : pg.planReady} lead={o.profile?.startPath === "PLACEMENT_TEST" ? pg.fromTest : pg.fromScratch}>
          <div className="grid gap-[clamp(10px,1.8vh,16px)]">
            {tool && (
              <p className="flex items-center gap-3 text-[1rem] font-semibold text-web-ink">
                <BrandIcon brand={tool} size={32} className="rounded-[8px]" />
                {TOOL_NAME[tool as Tool]}
              </p>
            )}
            <ol className="grid gap-[clamp(6px,1vh,8px)]" data-testid="onboarding-plan">
              {first.map((x, i) => (
                <li key={x.title + i} className="flex items-center gap-4 rounded-[10px] border-[1.5px] border-web-line-strong bg-web-white p-[clamp(10px,1.6vh,16px)]">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-web-bg text-[0.875rem] font-semibold text-web-ink ring-1 ring-web-line">{i + 1}</span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[0.8125rem] text-web-muted">{x.label}</span>
                    <span className="block text-[1rem] font-semibold text-web-ink">{x.title}</span>
                  </span>
                </li>
              ))}
            </ol>
            {role === "virksomhed" && <SoftNote>{pg.colleagues}</SoftNote>}
            {role === "medarbejder" && tool && o.companyTrackKey === o.trackKey && (
              <SoftNote>{format(t.account.companyTool, { tool: TOOL_NAME[tool as Tool], company: o.organizationName })}</SoftNote>
            )}
            <form action={finishOnboarding}>
              <button type="submit" className={PRIMARY_CLASS}>
                {pg.toDashboard}
              </button>
            </form>
          </div>
        </OnboardingFrame>
      );
    }
  }
}

export default function OnboardingPage(props: PageProps<"/kom-i-gang">) {
  return (
    <Suspense>
      <Content searchParams={props.searchParams as Promise<Search>} />
    </Suspense>
  );
}
