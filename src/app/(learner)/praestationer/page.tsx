import type { Metadata } from "next";
import { Suspense } from "react";
import { Praestationer } from "@/components/platform/praestationer/Praestationer";
import { certPreviews } from "@/components/platform/certifikat/certPreviews";
import { chosenTool, summary, visibleKurser } from "@/server/kurser/catalog";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { activityStreak, listCourseViews } from "@/server/platform/views";
import { getBadgeCollection, getXpSummary } from "@/server/gamification/collection";
import { getT } from "@/server/i18n/locale";
import { getLocale } from "@/server/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).app.achievements.title };
}

// Præstationer (Marco 2026-11-30): level, progress, forløb, badges and recent milestones. Real: streak and lessons done.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/praestationer");
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const [streak, courses, badges, xp] = await Promise.all([activityStreak(db(), owner), listCourseViews(db(), owner), getBadgeCollection(db(), ctx.user.id), getXpSummary(db(), ctx.user.id)]);
  const tool = await chosenTool(db(), owner);
  // No XP in companies (00 § 10k).
  const business = (await db().organization.findUnique({ where: { id: owner.organizationId }, select: { type: true } }))?.type === "BUSINESS";
  const kurser = visibleKurser(tool, (await getLocale()));
  const certs = await certPreviews(ctx.user.name, kurser);
  return <Praestationer kurser={kurser.map(summary)} certs={certs} data={{ streak: streak.streak, week: streak.week, lessonsDone: courses.reduce((s, c) => s + c.done, 0), badges, xp: business ? null : xp }} />;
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
