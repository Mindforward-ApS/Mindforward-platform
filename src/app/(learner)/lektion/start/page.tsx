import type { Metadata } from "next";
import { Suspense } from "react";
import { StartLektion } from "@/components/platform/lektion/interaktiv/StartLektion";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Fortæl Sofia om dit arbejde" };

// Interactive lessons, design step (Marco's spec 2026-12-01). Sofia is the tutor; example content, no AI yet.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/lektion/start");
  return <StartLektion />;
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
