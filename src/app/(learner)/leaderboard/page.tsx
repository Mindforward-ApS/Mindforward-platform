import type { Metadata } from "next";
import { Suspense } from "react";
import { Leaderboard } from "@/components/platform/leaderboard/Leaderboard";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Leaderboard" };

// Leaderboard (Marco 2026-11-30): example ranking until there is a points backend.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/leaderboard");
  return <Leaderboard />;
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
