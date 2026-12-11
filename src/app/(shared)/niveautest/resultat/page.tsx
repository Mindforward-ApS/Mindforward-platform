import Link from "next/link";
import { cookies } from "next/headers";
import { Suspense, type ReactNode } from "react";
import { OnboardingFrame } from "@/components/onboarding/frame";
import { ErrorNote, Field, PRIMARY_CLASS, SoftNote } from "@/components/onboarding/parts";
import { FullScreen } from "@/components/placement/full-screen";
import { placementConfig } from "@/lib/config/placement";
import { MARKETING_CONSENT } from "@/lib/legal/marketing-consent";
import { format, getMessages } from "@/lib/i18n";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { findAnonymousResult, latestUserResult, resultView, type ResultView } from "@/server/placement/service";
import { PLACEMENT_COOKIE } from "@/server/placement/tokens";
import { giveMarketingConsent } from "./actions";

// P5: the result is shown WITHOUT email or consent, in the onboarding frame like "Din plan er klar" (Marco
// 2026-12-12): white rows, one black button. Below it: the voluntary, UNTICKED consent checkbox (MFL § 10) and
// "Tag testen igen". "Gem resultat og fortsæt gratis" → signup (the anonymous result travels in an httpOnly cookie).

const CONSENT_ERRORS = { "fejl-kryds": "notTicked", "fejl-email": "invalidEmail", "fejl-graense": "rateLimited", "fejl-generel": "generic" } as const;

const ROW = "flex items-center gap-4 rounded-[10px] border-[1.5px] border-web-line-strong bg-web-white p-[clamp(10px,1.6vh,16px)]";
const NUMBER = "grid size-8 shrink-0 place-items-center rounded-full bg-web-bg text-[0.875rem] font-semibold text-web-ink ring-1 ring-web-line";
const TAG = "shrink-0 rounded-[4px] bg-[#141416]/[0.06] px-2.5 py-0.5 text-[0.75rem] font-semibold text-web-ink/75";

function Section({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <section className="grid gap-[clamp(6px,1vh,10px)]">
      <div>
        <h2 className="text-[1rem] font-semibold text-web-ink">{title}</h2>
        {sub && <p className="mt-0.5 text-[0.875rem] text-web-muted">{sub}</p>}
      </div>
      {children}
    </section>
  );
}

function SaveButton({ saved }: { saved: boolean }) {
  const t = getMessages().placement.result;
  return (
    <div className="grid gap-[clamp(6px,1vh,10px)]">
      <p className="text-[0.875rem] text-web-muted">
        <span className="font-semibold text-web-ink">{saved ? t.savedTitle : t.saveTitle}.</span> {saved ? t.savedBody : t.saveBody}
      </p>
      <Link href={saved ? "/hjem" : "/opret?next=/plan"} className={PRIMARY_CLASS}>
        {saved ? t.toPlan : t.saveButton}
      </Link>
    </div>
  );
}

function ResultBody({ view, saved }: { view: ResultView; saved: boolean }) {
  const t = getMessages().placement.result;
  const { score } = view.plan;
  const preview = view.plan.items.slice(0, placementConfig.planPreviewCount);
  const more = view.plan.items.length - preview.length;
  return (
    <>
      <ul className="grid gap-[clamp(6px,1vh,8px)]" aria-label={t.areasTitle} data-testid="result-areas">
        {score.areas.map((a) => (
          <li key={a.id} className={ROW}>
            <span className="min-w-0 flex-1 text-[1rem] font-semibold text-web-ink">{a.label}</span>
            <span className="text-[0.875rem] text-web-muted tabular-nums">{format(t.areaScore, { correct: a.correct, total: a.total })}</span>
            <span className={`${TAG} w-[5.5rem] text-center`}>{t.areaStates[a.state]}</span>
          </li>
        ))}
      </ul>

      <SaveButton saved={saved} />

      <Section title={t.recommendationsTitle}>
        <ol className="grid gap-[clamp(6px,1vh,8px)]" data-testid="result-recommendations">
          {score.recommendations.map((r, i) => (
            <li key={r.areaId} className={ROW}>
              <span className={NUMBER} aria-hidden="true">
                {i + 1}
              </span>
              <span className="min-w-0 text-[0.9375rem] leading-snug text-web-ink">{r.text}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t.planTitle} sub={t.planIntro}>
        <ol className="grid gap-[clamp(6px,1vh,8px)]" data-testid="result-plan">
          {preview.map((i, n) => (
            <li key={i.moduleId} className={ROW}>
              <span className={NUMBER} aria-hidden="true">
                {n + 1}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block text-[0.8125rem] text-web-muted">{format(t.minutes, { minutes: i.minutes })}</span>
                <span className="block text-[1rem] font-semibold text-web-ink">{i.title}</span>
              </span>
              {i.prioritized && <span className={TAG}>{t.prioritized}</span>}
              {i.skippable && <span className={TAG}>{t.skippable}</span>}
            </li>
          ))}
        </ol>
        {more > 0 && <p className="text-[0.875rem] text-web-muted">{format(t.planMore, { count: more })}</p>}
        {view.plan.excludedForTier.length > 0 && (
          <SoftNote>
            <span className="font-semibold text-web-ink">{t.excludedTitle}.</span> {t.excludedIntro}
          </SoftNote>
        )}
      </Section>
    </>
  );
}

function ConsentForm({ status, email }: { status?: string; email?: string }) {
  const t = getMessages().placement.consent;
  const errorKey = status && status in CONSENT_ERRORS ? CONSENT_ERRORS[status as keyof typeof CONSENT_ERRORS] : undefined;
  return (
    <section id="samtykke" className="grid scroll-mt-6 gap-[clamp(8px,1.4vh,14px)] rounded-[10px] bg-web-white p-[clamp(14px,2.2vh,20px)] ring-1 ring-web-line">
      <div>
        <h2 className="text-[1rem] font-semibold text-web-ink">{t.title}</h2>
        <p className="mt-0.5 text-[0.875rem] text-web-muted">{t.intro}</p>
      </div>
      {status === "sendt" && <SoftNote role="status">{t.sent}</SoftNote>}
      {errorKey && <ErrorNote>{t.errors[errorKey]}</ErrorNote>}
      <form action={giveMarketingConsent} className="grid gap-[clamp(8px,1.4vh,14px)]">
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        {/* Never pre-ticked (no defaultChecked) and never a condition for the result. */}
        <label className="flex cursor-pointer items-start gap-3 text-[0.875rem] leading-snug text-web-ink">
          <input type="checkbox" name="consent" value="yes" data-testid="marketing-consent" className="mt-0.5 size-4 shrink-0 cursor-pointer accent-web-ink" />
          <span>{MARKETING_CONSENT.text}</span>
        </label>
        <Field label={t.emailLabel} name="email" type="email" autoComplete="email" defaultValue={email} required />
        <button
          type="submit"
          className="h-10 justify-self-start rounded-[8px] border-[1.5px] border-web-line-strong bg-web-white px-5 text-[0.9375rem] font-semibold text-web-ink transition hover:border-web-ink"
        >
          {t.submit}
        </button>
      </form>
      <Link href="/privatliv" className="justify-self-start text-[0.875rem] text-web-muted underline hover:text-web-ink">
        {t.privacyLink}
      </Link>
    </section>
  );
}

async function Content({ searchParams }: { searchParams: Promise<{ samtykke?: string }> }) {
  const t = getMessages().placement.result;
  const [sp, jar, ctx] = await Promise.all([searchParams, cookies(), getAuthContext()]);
  const token = jar.get(PLACEMENT_COOKIE)?.value;
  const result = (token ? await findAnonymousResult(db(), token) : null) ?? (ctx ? await latestUserResult(db(), ctx.user.id, ctx.session.activeOrganizationId) : null);
  const view = result ? await resultView(db(), result) : null;

  if (!view) {
    return (
      <OnboardingFrame pct={0} backHref="/niveautest" title={t.notFoundTitle} lead={t.notFound}>
        <Link href="/niveautest" className={PRIMARY_CLASS}>
          {t.retake}
        </Link>
      </OnboardingFrame>
    );
  }

  const { score } = view.plan;
  const saved = Boolean(view.result.userId);
  return (
    <OnboardingFrame
      pct={100}
      backHref="/niveautest"
      title={t.title}
      lead={
        <span data-testid="result-overall">
          {format(t.overall, { level: score.level, label: t.levelLabels[score.level] })} · {format(t.score, { correct: score.correct, total: score.total })}
        </span>
      }
    >
      <div className="grid gap-[clamp(14px,2.6vh,28px)]">
        <ResultBody view={view} saved={saved} />
        <ConsentForm status={sp.samtykke} email={ctx?.user.email} />
        <Link href="/niveautest" className="justify-self-start text-[0.875rem] font-semibold text-web-ink underline">
          {t.retake}
        </Link>
      </div>
    </OnboardingFrame>
  );
}

export default function PlacementResultPage(props: PageProps<"/niveautest/resultat">) {
  return (
    <FullScreen>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ samtykke?: string }>} />
      </Suspense>
    </FullScreen>
  );
}
