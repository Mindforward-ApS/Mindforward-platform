import type { Metadata } from "next";
import { Suspense } from "react";
import { BadgeCollection } from "@/components/platform/gamification/BadgeCollection";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { getBadgeCollection, getXpSummary } from "@/server/gamification/collection";
import { getT } from "@/server/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).app.badgePage.title };
}

// The badge collection (gamification v1, spec 5.4), reached from Præstationer and the badge counter.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/praestationer/badges");
  const [badges, xp, org] = await Promise.all([
    getBadgeCollection(db(), ctx.user.id),
    getXpSummary(db(), ctx.user.id),
    db().organization.findUnique({ where: { id: ctx.membership.organizationId }, select: { type: true } }),
  ]);
  // No XP in companies (00 § 10k).
  const business = org?.type === "BUSINESS";
  return <BadgeCollection badges={badges.map((b) => ({ ...b, unlockedAt: b.unlockedAt?.toISOString() ?? null }))} xp={business ? null : xp} />;
}

export default function Page() {
  return (
    <div data-pf-cream data-pf-dash>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
