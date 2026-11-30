import type { Metadata } from "next";
import { Suspense } from "react";
import { Praestationer } from "@/components/platform/praestationer/Praestationer";
import { formatDateDa } from "@/lib/format-date";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { listMyCertificates } from "@/server/certificates/service";
import { db } from "@/server/db";
import { activityStreak, listCourseViews } from "@/server/platform/views";

export const metadata: Metadata = { title: "Præstationer" };

// Præstationer (Marco 2026-11-30): level, badges, certificates and skills. Certificate management stays at /certifikater.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/praestationer");
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const [certs, streak, courses] = await Promise.all([listMyCertificates(db(), ctx.user.id), activityStreak(db(), owner), listCourseViews(db(), owner)]);
  return (
    <Praestationer
      data={{
        streak: streak.streak,
        lessonsDone: courses.reduce((s, c) => s + c.done, 0),
        certificates: certs.map((c) => ({ id: c.id, title: c.track.displayName, level: c.levelLabel, issued: formatDateDa(c.issuedAt), code: c.verificationCode })),
      }}
    />
  );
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
