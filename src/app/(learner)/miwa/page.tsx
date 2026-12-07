import type { Metadata } from "next";
import { Suspense } from "react";
import { SpoergMiwa } from "@/components/platform/miwa/SpoergMiwa";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Spørg Miwa" };

// Spørg Miwa (Marco 2026-11-30): full chat page with example answers until Miwa has an AI backend.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/miwa");
  return <SpoergMiwa />;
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
