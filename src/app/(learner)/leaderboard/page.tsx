import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LEADERBOARD_ENABLED } from "@/lib/config/features";
import { Leaderboard } from "@/components/platform/leaderboard/Leaderboard";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getT } from "@/server/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).pages.meta.leaderboard };
}

// Leaderboard (Marco 2026-11-30): example ranking until there is a points backend.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/leaderboard");
  if (!LEADERBOARD_ENABLED) notFound(); // switched off: a plain 404, not a silent jump to the dashboard (FEJLLISTE 38); hidden until there are more users (src/lib/config/features.ts)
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
