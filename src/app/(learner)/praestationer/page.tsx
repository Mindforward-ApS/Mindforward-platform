import type { Metadata } from "next";
import { Suspense } from "react";
import { Praestationer } from "@/components/platform/praestationer/Praestationer";
import { CertFit } from "@/components/platform/certifikat/CertFit";
import { CertV7 } from "@/components/platform/certifikat/CertV7";
import { chosenTool, summary, visibleKurser } from "@/server/kurser/catalog";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { activityStreak, listCourseViews } from "@/server/platform/views";
import { getBadgeCollection, getXpSummary } from "@/server/gamification/collection";

export const metadata: Metadata = { title: "Præstationer" };

// Præstationer (Marco 2026-11-30): level, progress, forløb, badges and recent milestones. Real: streak and lessons done.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/praestationer");
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const [streak, courses, badges, xp] = await Promise.all([activityStreak(db(), owner), listCourseViews(db(), owner), getBadgeCollection(db(), ctx.user.id), getXpSummary(db(), ctx.user.id)]);
  const tool = await chosenTool(db(), owner);
  // No XP in companies (00 § 10k).
  const business = (await db().organization.findUnique({ where: { id: owner.organizationId }, select: { type: true } }))?.type === "BUSINESS";
  const kurser = visibleKurser(tool);
  // Det godkendte certifikat (V7) for hvert kursus, med brugerens navn; dato, score og ID kommer, når det er udstedt.
  const certs = Object.fromEntries(
    kurser.map((k) => [
      k.slug,
      <CertFit key={k.slug}>
        <CertV7
          d={{
            name: ctx.user.name,
            course: k.title,
            level: `${k.modules.length} moduler`,
            skills: k.modules.slice(0, 4).map((m) => m.title),
            hours: `${Math.round(k.modules.flatMap((m) => m.lessons).reduce((s, l) => s + l.minutes, 0) / 60)} timer`,
            date: "—",
            id: "Låst",
            verifyUrl: "https://mindforward.dk",
            signer: "Marco Nielsen",
            signerTitle: "Stifter, Mindforward",
            score: "—",
            tasks: "—",
          }}
        />
      </CertFit>,
    ]),
  );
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
