import type { Metadata } from "next";
import { Suspense } from "react";
import { Projekt } from "@/components/platform/lektion/interaktiv/Projekt";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Mit projekt og min kontekst" };

// Interactive lessons, design step (Marco's spec 2026-12-01). Sofia is the tutor; example content, no AI yet.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/lektion/projekt");
  return <Projekt />;
}

export default function Page() {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
