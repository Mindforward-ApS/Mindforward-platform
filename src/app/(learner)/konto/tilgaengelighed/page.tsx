import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { A11ySettings } from "@/components/platform/gamification/A11yPanel";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Tilgængelighed" };

// Accessibility panel (gamification v1, spec 6), under Indstillinger. Saved on the user and respected everywhere.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/konto/tilgaengelighed");
  return (
    <div data-lf-root className="mx-auto flex max-w-[640px] flex-col gap-4 pt-2 text-heading">
      <Link href="/konto" className="text-[13.5px] font-semibold hover:underline">← Indstillinger</Link>
      <h1 className="text-[28px] font-extrabold tracking-[-0.025em]">Tilgængelighed</h1>
      <p className="text-[15px] leading-relaxed">Vælg det, der gør det lettest for dig. Valgene gemmes på din profil og gælder overalt på platformen. Rolig tilstand slår også til af sig selv, hvis din computer er sat til at begrænse bevægelse.</p>
      <A11ySettings />
      <p className="text-[13.5px] text-heading/70">Alle lektioner kan også læses op. Vælg <b>Hør</b> i lektionen.</p>
    </div>
  );
}

export default function Page() {
  return (
    <div data-pf-cream data-pf-dash>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
