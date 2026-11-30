import type { Metadata } from "next";
import { Suspense } from "react";
import { Udforsk } from "@/components/platform/udforsk/Udforsk";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { listCourseViews } from "@/server/platform/views";

export const metadata: Metadata = { title: "Udforsk" };

// Udforsk (Marco 2026-11-30): courses, practice, community and the leaderboard in one place. The module catalogue
// stays at /moduler.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/udforsk");
  const courses = await listCourseViews(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  return <Udforsk courses={courses.map((c) => ({ slug: c.slug, title: c.title, total: c.total, href: `/forloeb/${c.slug}` }))} />;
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
