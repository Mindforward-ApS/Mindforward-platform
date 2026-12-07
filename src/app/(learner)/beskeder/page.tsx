import type { Metadata } from "next";
import { Suspense } from "react";
import { Beskeder } from "@/components/platform/beskeder/Beskeder";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Beskeder" };

// Beskeder = the community's "Direkte beskeder" (Marco 2026-12-01). Example threads until there is a messages
// backend. Signed-in members only, like every app page.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/beskeder");
  return <Beskeder />;
}

export default function MessagesPage() {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
