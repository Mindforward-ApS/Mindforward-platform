import type { Metadata } from "next";
import { Suspense } from "react";
import { Grupper } from "@/components/platform/community/Grupper";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Mine netværk" };

// Mine netværk = the community tab (Marco 2026-12-01). Example groups until there is a community backend.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/community/netvaerk");
  return <Grupper kind="netvaerk" />;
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
