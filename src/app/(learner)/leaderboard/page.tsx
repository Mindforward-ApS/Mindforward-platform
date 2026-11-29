import type { Metadata } from "next";
import { Suspense } from "react";
import { KommerSnart } from "@/components/platform/soon/KommerSnart";
import { getMessages } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Leaderboard" };

// Menu item without a page yet (Marco 2026-11-29): signed-in users see "Kommer snart".
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/leaderboard");
  return <KommerSnart title={getMessages().platform.nav.leaderboard} />;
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
