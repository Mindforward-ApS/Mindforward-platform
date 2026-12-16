import type { Metadata } from "next";
import { Suspense } from "react";
import { Praestationer } from "@/components/platform/praestationer/Praestationer";
import { certPreviews } from "@/components/platform/certifikat/certPreviews";
import { chosenTool, summary, visibleKurser } from "@/server/kurser/catalog";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { getBadgeCollection, getXpSummary } from "@/server/gamification/collection";
import { getT } from "@/server/i18n/locale";
import { getLocale } from "@/server/i18n/locale";
import { praestationerKurser } from "@/server/kurser/oversigt";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).app.achievements.title };
}

// Præstationer (Marco 2026-11-30): level, progress, forløb, badges and recent milestones, all from real data.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/praestationer");
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  // Independent reads in parallel (speed, 2026-12-16).
  const [tool, locale, badges, xp, org] = await Promise.all([
    chosenTool(db(), owner),
    getLocale(),
    getBadgeCollection(db(), ctx.user.id),
    getXpSummary(db(), ctx.user.id),
    db().organization.findUnique({ where: { id: owner.organizationId }, select: { type: true } }),
  ]);
  // No XP in companies (00 § 10k).
  const business = org?.type === "BUSINESS";
  const kurser = visibleKurser(tool, locale);
  const [progress, certs] = await Promise.all([praestationerKurser(db(), owner, tool, locale), certPreviews(ctx.user.name, kurser)]);
  return <Praestationer kurser={kurser.map(summary)} certs={certs} data={{ progress, badges, xp: business ? null : xp }} />;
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
