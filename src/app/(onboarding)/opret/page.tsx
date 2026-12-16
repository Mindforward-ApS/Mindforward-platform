import { redirect } from "next/navigation";
import { configuredSsoProviders } from "@/server/auth/sso";
import { Suspense } from "react";
import { SignupForm } from "@/components/onboarding/forms";
import { OnboardingFrame } from "@/components/onboarding/frame";
import { onboardingKind, progressPct, sideSteps } from "@/lib/config/onboarding";
import { signInWithProvider } from "@/app/(auth)/log-ind/actions";

import { safeNextPath } from "@/lib/safe-next";
import { getAuthContext } from "@/server/auth/authz";
import { requestSignupCode } from "./actions";
import { privateSignupEnabled } from "@/server/orgs/private-signup";
import { allowedKind } from "@/server/orgs/start";
import { getLocale, getT } from "@/server/i18n/locale";
import { format } from "@/lib/i18n";

// "Tilmeld" (approved preview, Marco 11 Nov 2026). The website's "Tilmeld dig" / "Tilmeld jer" buttons link here
// with ?type=privat / ?type=virksomhed, which skips the first choice. With ?next= (invitation, saved test
// result) the choice is skipped too: the existing post-login landing takes over after the code.

type Search = { type?: string; next?: string };

async function Content({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const next = safeNextPath(sp.next);
  if (await getAuthContext()) redirect(next ? `/start?next=${encodeURIComponent(next)}` : "/kom-i-gang");
  // PRIVAT_TILMELDING off (Marco 2026-12-16): only company accounts; an old ?type=privat link opens the company form.
  const privateSignup = privateSignupEnabled();
  const kind = allowedKind(onboardingKind.safeParse(sp.type).data ?? null, privateSignup);
  const m = await getT();
  const t = m.onboarding;
  const pg = m.practice.signupPage;

  // One sign-up screen (Marco 2026-12-11): the Virksomhed/Privat switch is in the form, Google and Microsoft below.
  const role = kind ?? "virksomhed";
  // Only providers that are set up (Marco 2026-12-16); none → no SSO block at all.
  const providers = configuredSsoProviders();
  return (
    <OnboardingFrame
      kind={kind}
      pct={progressPct(role, "tilmeld", null)}
      title={!privateSignup ? pg.titleBusinessOnly : kind === "privat" ? pg.titlePersonal : pg.titleBusiness}
      lead={privateSignup ? t.signup.lead : t.signup.leadBusinessOnly}
      steps={sideSteps(role, null, "tilmeld", await getLocale())}
    >
      <SignupForm
        t={t.signup}
        kind={kind}
        businessOnly={!privateSignup}
        next={next}
        action={requestSignupCode}
        ssoFormId="opret-sso"
        sso={providers.length > 0 &&
          <form id="opret-sso" action={signInWithProvider} className="grid gap-[clamp(8px,1.4vh,14px)]">
            {next && <input type="hidden" name="next" value={next} />}
            <input type="hidden" name="fra" value="opret" />
            {providers.map((b) => (
              <button key={b} type="submit" name="provider" value={b} className="flex h-[clamp(40px,5.6vh,48px)] w-full items-center justify-center gap-3 rounded-[8px] border border-web-line-strong bg-web-white text-[0.9375rem] font-medium text-web-ink transition hover:border-web-stage-muted/60">
                {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
                <img src={`/brands/${b}.svg`} alt="" width={20} height={20} />
                {format(pg.continueWith, { provider: b === "google" ? "Google" : "Microsoft" })}
              </button>
            ))}
          </form>
        }
      />
    </OnboardingFrame>
  );
}

export default function SignupPage(props: PageProps<"/opret">) {
  return (
    <Suspense>
      <Content searchParams={props.searchParams as Promise<Search>} />
    </Suspense>
  );
}
