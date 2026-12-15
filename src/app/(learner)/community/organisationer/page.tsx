import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { COMMUNITY_ENABLED } from "@/lib/config/features";
import { Grupper } from "@/components/platform/community/Grupper";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getT } from "@/server/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).pages.meta.organizations };
}

// Mine organisationer = the community tab (Marco 2026-12-01). Example groups until there is a community backend.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/community/organisationer");
  if (!COMMUNITY_ENABLED) notFound(); // switched off: a plain 404, not a silent jump to the dashboard (FEJLLISTE 38); hidden until 100–200 users (src/lib/config/features.ts)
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
