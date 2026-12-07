import type { Metadata } from "next";
import { Suspense } from "react";
import { Overblik } from "@/components/platform/lektion/interaktiv/Overblik";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Kom godt i gang med prompts" };

// Interactive lessons, design step (Marco's spec 2026-12-01). Sofia is the tutor; example content, no AI yet.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/lektion");
  return <Overblik />;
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
