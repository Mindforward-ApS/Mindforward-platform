import type { Metadata } from "next";
import { Suspense } from "react";
import { BadgeCollection } from "@/components/platform/gamification/BadgeCollection";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { getBadgeCollection, getXpSummary } from "@/server/gamification/collection";

export const metadata: Metadata = { title: "Badges" };

// The badge collection (gamification v1, spec 5.4), reached from Præstationer and the badge counter.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/praestationer/badges");
  const [badges, xp] = await Promise.all([getBadgeCollection(db(), ctx.user.id), getXpSummary(db(), ctx.user.id)]);
  return <BadgeCollection badges={badges.map((b) => ({ ...b, unlockedAt: b.unlockedAt?.toISOString() ?? null }))} xp={xp} />;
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
