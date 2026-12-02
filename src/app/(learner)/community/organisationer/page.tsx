import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { COMMUNITY_ENABLED } from "@/lib/config/features";
import { Grupper } from "@/components/platform/community/Grupper";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Mine organisationer" };

// Mine organisationer = the community tab (Marco 2026-12-01). Example groups until there is a community backend.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/community/organisationer");
  if (!COMMUNITY_ENABLED) redirect("/hjem"); // hidden until 100–200 users (src/lib/config/features.ts)
  return <Grupper kind="organisationer" />;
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
