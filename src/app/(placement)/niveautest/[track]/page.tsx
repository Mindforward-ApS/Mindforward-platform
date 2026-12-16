import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { PlacementForm, type ClientTest } from "@/components/placement/placement-form";
import { sideSteps, type SideStep } from "@/lib/config/onboarding";
import { serverEnv } from "@/lib/env";

import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { loadOnboarding, OnboardingError } from "@/server/onboarding/service";
import { getPlacementTest, trackFromSlug } from "@/server/placement/content";
import { issueStartToken } from "@/server/placement/tokens";
import { submitPlacementTest } from "./actions";
import { getLocale, getT } from "@/server/i18n/locale";
import { privateSignupEnabled } from "@/server/orgs/private-signup";

// One question per screen in the onboarding frame (Marco 2026-12-12). Inside the onboarding (?fra=kom-i-gang) the
// brown panel shows the step list with "Niveautest" as the current step; the standalone test shows the frame alone.

const ERRORS = { mangler: "incomplete", hurtig: "tooFast", udloebet: "expired", graense: "rateLimited", generel: "generic" } as const;

async function Content({ params, searchParams }: { params: Promise<{ track: string }>; searchParams: Promise<{ fejl?: string; fra?: string }> }) {
  const [{ track: slug }, sp] = await Promise.all([params, searchParams]);
  const track = trackFromSlug(slug);
  if (!track) notFound();
  await connection();
  const t = (await getT()).placement.test;
  const test = getPlacementTest(track);
  // Never ship the answer key to the browser.
  const { areas: _areas, questions, ...rest } = test;
  const clientTest: ClientTest = { ...rest, questions: questions.map(({ correct: _correct, ...q }) => q) };
  const ctx = await getAuthContext();
  const errorKey = sp.fejl && sp.fejl in ERRORS ? ERRORS[sp.fejl as keyof typeof ERRORS] : undefined;
  const inOnboarding = Boolean(ctx && sp.fra === "kom-i-gang");

  let steps: SideStep[] | undefined;
  if (ctx && inOnboarding) {
    let o: Awaited<ReturnType<typeof loadOnboarding>> | null = null;
    if (ctx.session.activeOrganizationId) {
      try {
        o = await loadOnboarding(db(), { userId: ctx.user.id, organizationId: ctx.session.activeOrganizationId });
      } catch (err) {
        if (!(err instanceof OnboardingError)) throw err;
      }
    }
    steps = sideSteps(o?.role ?? "virksomhed", o?.profile?.startPath ?? null, "test", await getLocale(), { membership: privateSignupEnabled() });
  }

  return (
    <PlacementForm
      test={clientTest}
      t={t}
      action={submitPlacementTest}
      slug={slug}
      startToken={issueStartToken(track, serverEnv().BETTER_AUTH_SECRET)}
      returnTo={inOnboarding ? "kom-i-gang" : undefined}
      steps={steps}
      exitHref={inOnboarding ? "/kom-i-gang?trin=vaerktoej" : "/niveautest"}
      error={errorKey ? t.errors[errorKey] : undefined}
      note={ctx && !inOnboarding ? t.loggedInNote : undefined}
    />
  );
}

export default function PlacementTestPage(props: PageProps<"/niveautest/[track]">) {
  return (
    <>
      <Suspense>
        <Content params={props.params} searchParams={props.searchParams as Promise<{ fejl?: string; fra?: string }>} />
      </Suspense>
    </>
  );
}
