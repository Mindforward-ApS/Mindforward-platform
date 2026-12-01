import type { Metadata } from "next";
import { Suspense } from "react";
import { VaelgLektion } from "@/components/platform/lektion/interaktiv/VaelgLektion";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Vælg den bedste prompt" };

// Interactive lessons, design step (Marco's spec 2026-12-01). Sofia is the tutor; example content, no AI yet.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/lektion/vaelg");
  return <VaelgLektion />;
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
