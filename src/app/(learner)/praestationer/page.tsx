import type { Metadata } from "next";
import { Suspense } from "react";
import { Praestationer } from "@/components/platform/praestationer/Praestationer";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { activityStreak, listCourseViews } from "@/server/platform/views";

export const metadata: Metadata = { title: "Præstationer" };

// Præstationer (Marco 2026-11-30): level, progress, forløb, badges and recent milestones. Real: streak and lessons done.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/praestationer");
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const [streak, courses] = await Promise.all([activityStreak(db(), owner), listCourseViews(db(), owner)]);
  return <Praestationer data={{ streak: streak.streak, week: streak.week, lessonsDone: courses.reduce((s, c) => s + c.done, 0) }} />;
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
