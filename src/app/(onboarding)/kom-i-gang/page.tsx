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
import { getMessages } from "@/lib/i18n";
import { requireUser } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { loadOnboarding, nextStepFor, OnboardingError, slugOfTrack, type OnboardingContext } from "@/server/onboarding/service";
import { finishOnboarding, inviteTeam, makeInviteLink, saveAccessibility, saveCompanyStep, saveJob, saveLearning, saveMembership, saveStart, saveTool } from "./actions";
import { getPreferences } from "@/server/lessonflow/service";
import { kursus, TOOL_NAME, type Tool } from "@/server/kurser/catalog";

// Onboarding after the code (approved preview, Marco 11 Nov 2026): one question per screen with a progress bar.
// The step comes from ?trin= but never jumps past the first unanswered step; answers are prefilled when going back.

type Search = { trin?: string; type?: string };


function kindOf(role: OnboardingRole): OnboardingKind {
  return role === "privat" ? "privat" : "virksomhed";
}

function hrefFor(step: StepId, noOrg: boolean) {
  return `/kom-i-gang?trin=${step}${noOrg ? "&type=virksomhed" : ""}`;
}

/** The previous screen inside the signed-in part (sign-up, code and the external test are not revisited). */
function backFor(steps: StepId[], step: StepId, noOrg: boolean): string | null {
  const visible: StepId[] = steps.filter((s) => s !== "tilmeld" && s !== "kode" && s !== "test" && s !== "velkommen");
  const i = visible.indexOf(step);
  const prev = i > 0 ? visible[i - 1] : undefined;
  return prev ? hrefFor(prev, noOrg) : null;
}

async function Content({ searchParams }: { searchParams: Promise<Search> }) {
  const ctx = await guardPage(() => requireUser(), "/kom-i-gang");
  const sp = await searchParams;
  const t = getMessages().onboarding;

  let o: OnboardingContext | null = null;
  if (ctx.session.activeOrganizationId) {
    try {
      o = await loadOnboarding(db(), { userId: ctx.user.id, organizationId: ctx.session.activeOrganizationId });
    } catch (err) {
      if (!(err instanceof OnboardingError)) throw err;
    }
  }
  // No organization yet: only a new company admin (the company is created on "Om jeres virksomhed").
  const noOrg = !o;
  if (noOrg && sp.type !== "virksomhed") redirect("/start");

  const role: OnboardingRole = o?.role ?? "virksomhed";
  const kind = kindOf(role);
  const path = o?.profile?.startPath ?? null;
  const steps = onboardingSteps(role, path);
  const open: StepId = o ? nextStepFor(o) : "firma";
  const requested = isPostAuthStep(sp.trin) && steps.includes(sp.trin) ? sp.trin : open;
  // Never past the first open step ("velkommen" and "inviter" are always reachable before it).
  let step: StepId = steps.indexOf(requested) <= steps.indexOf(open) || requested === "inviter" ? requested : open;
  if (step === "velkommen") step = "tilgaengelighed";
  if (noOrg && step !== "tilgaengelighed") step = "firma";
  if (step === "inviter" && (noOrg || role !== "virksomhed")) step = open;
  if (step === "test" && o?.trackKey) redirect(`/niveautest/${slugOfTrack(o.trackKey) ?? ""}?fra=kom-i-gang`);

  const frame = { kind, pct: progressPct(role, step, path), backHref: backFor(steps, step, noOrg), steps: sideSteps(role, path, step) };

  switch (step) {
    case "tilgaengelighed": {
      const p = await getPreferences(db(), ctx.user.id);
      return (
        <OnboardingFrame {...frame} title="Skal vi tage hensyn til noget?" lead="Vi tilpasser tekst og lyd, så platformen virker for dig. Du kan ændre det når som helst.">
          <A11yForm initial={{ largeText: p.largeText, highContrast: p.highContrast, dyslexia: p.dyslexia, calm: p.calm }} action={saveAccessibility} />
        </OnboardingFrame>
      );
    }
    case "job": {
      const orgId = ctx.session.activeOrganizationId;
      const p = orgId ? await db().onboardingProfile.findUnique({ where: { organizationId_userId: { userId: ctx.user.id, organizationId: orgId } }, select: { brancheSlug: true, stillingSlug: true } }) : null;
      return (
        <OnboardingFrame {...frame} title="Hvad er dit job?" lead="Så viser vi prompts, eksempler og værktøjer, der passer til netop dit arbejde.">
          <JobForm initial={{ branche: p?.brancheSlug ?? "", stilling: p?.stillingSlug ?? "" }} action={saveJob} />
        </OnboardingFrame>
      );
    }
    case "laering": {
      const p = await getPreferences(db(), ctx.user.id);
      return (
        <OnboardingFrame {...frame} title="Hvordan lærer du bedst?" lead="Alt indhold findes i flere former. Vi viser dit valg først.">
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
            prices={{ single: formatKroner(p.SINGLE.totalOre), friend: formatKroner(p.FRIEND.totalOre), friendEach: formatKroner(p.FRIEND.perPersonOre), student: formatKroner(p.STUDENT.totalOre) }}
            initial={{ plan: o?.profile?.personalPlan ?? "", friendEmail: o?.profile?.friendEmail ?? "", studentEmail: o?.profile?.studentEmail ?? "" }}
            action={saveMembership}
          />
        </OnboardingFrame>
      );
    }
    case "firma": {
      const p = onboardingPrices.team;
      return (
        <OnboardingFrame {...frame} backHref={noOrg ? null : frame.backHref} title={t.company.title} lead={t.company.lead}>
          <CompanyForm
            t={t.company}
            continueLabel={t.continue}
            prices={{ small: formatKroner(p.SIZE_1_9.perUserOre), large: formatKroner(p.SIZE_10_PLUS.perUserOre) }}
            initial={{ name: o?.orgType === "BUSINESS" ? o.organizationName : "", band: o?.profile?.teamSizeBand ?? "" }}
            action={saveCompanyStep}
          />
        </OnboardingFrame>
      );
    }
    case "inviter": {
      const org = await db().organization.findUniqueOrThrow({ where: { id: ctx.session.activeOrganizationId ?? "" }, select: { dpaAcceptedAt: true } });
      const canInvite = Boolean(org.dpaAcceptedAt);
      const isOwner = o?.membershipRole === "OWNER";
      return (
        <OnboardingFrame {...frame} title={t.invite.title} lead={t.invite.lead}>
          <InviteForm
            t={t.invite}
            canInvite={canInvite}
            // The data processing agreement must be accepted before the first invitation (docs/10 § 1.2).
            dpaNotice={
              <SoftNote>
                {getMessages().orgAdmin.invite.dpaRequired}{" "}
                {isOwner && (
                  <Link href="/virksomhed/databehandleraftale" className="font-semibold text-web-ink underline">
                    {t.invite.dpaLink}
                  </Link>
                )}
              </SoftNote>
            }
            action={inviteTeam}
            linkAction={makeInviteLink}
            skipHref={hrefFor("job", false)}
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
      const lead = role === "privat" ? t.tool.leadPrivat : t.tool.leadVirksomhed;
      const active = await db().track.findMany({ where: { isActive: true, key: { in: ["CHATGPT", "COPILOT", "CLAUDE"] } }, select: { key: true } });
      const order = ["chatgpt", "copilot", "claude"] as const;
      const tools = order.filter((s) => active.some((a) => slugOfTrack(a.key) === s)).map((slug) => ({ slug, name: t.tool.names[slug] }));
      return (
        <OnboardingFrame {...frame} title={t.tool.title} lead={lead}>
          <ToolForm t={t.tool} tools={tools} lead={lead} initial={o?.trackKey ? (slugOfTrack(o.trackKey) ?? "") : ""} action={saveTool} continueLabel={t.continue} />
        </OnboardingFrame>
      );
    }
    default: {
      // "plan" — Du er klar! (Marco 2026-12-11): the tool and the first modules in the order of Kurser, then the
      // dashboard.
      if (!o) redirect(hrefFor("firma", true));
      const tool = o.trackKey ? slugOfTrack(o.trackKey) : null;
      const intro = tool ? kursus(tool) : null;
      const forstaa = kursus("forstaa-ai");
      const first = [
        ...(intro?.modules[0] ? [{ title: intro.modules[0].title, label: `${TOOL_NAME[tool as Tool]} · modul 1` }] : []),
        ...(forstaa?.modules.slice(0, 2).map((m, i) => ({ title: m.title, label: `Forstå AI · modul ${i + 1}` })) ?? []),
      ];
      const name = (await db().user.findUnique({ where: { id: ctx.user.id }, select: { firstName: true, name: true } }));
      const who = name?.firstName || name?.name.split(" ")[0] || "";
      return (
        <OnboardingFrame {...frame} title={who ? `Din plan er klar, ${who}` : "Din plan er klar"} lead={o.profile?.startPath === "PLACEMENT_TEST" ? "Vi har sat dit forløb sammen ud fra niveautesten." : "Du starter helt fra begyndelsen."}>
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
            {role === "virksomhed" && <SoftNote>Dine kolleger får deres egen korte opstart, når de åbner invitationen.</SoftNote>}
            <form action={finishOnboarding}>
              <button type="submit" className={PRIMARY_CLASS}>
                Gå til dashboardet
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
