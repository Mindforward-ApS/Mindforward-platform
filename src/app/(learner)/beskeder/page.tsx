import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { COMMUNITY_ENABLED } from "@/lib/config/features";
import { Beskeder } from "@/components/platform/beskeder/Beskeder";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getT } from "@/server/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).pages.meta.messages };
}

// Beskeder = the community's "Direkte beskeder" (Marco 2026-12-01). Example threads until there is a messages
// backend. Signed-in members only, like every app page. Hidden with the community, so real users never see the example
// threads (Marco 2026-12-15).
async function Content() {
  if (!COMMUNITY_ENABLED) notFound(); // switched off: a plain 404, not a silent jump to the dashboard (FEJLLISTE 38)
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
