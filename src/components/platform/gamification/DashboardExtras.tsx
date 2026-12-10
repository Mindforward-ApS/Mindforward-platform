import { Suspense } from "react";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { getDueReview, getTimeSaver } from "@/server/gamification/missions";
import { ReviewCard } from "./ReviewCard";
import { TimeSaver } from "./TimeSaver";

// Dashboard additions (gamification v1): Sofia's review question when one is due, and the time saver. In companies the
// time saver lives in the AI-adoption card in the sidebar instead (Marco 2026-12-10), so `saver` is off there.
async function Load({ saver: showSaver }: { saver: boolean }) {
  const ctx = await getAuthContext();
  const orgId = ctx?.session.activeOrganizationId;
  if (!ctx || !orgId) return null;
  const owner = { userId: ctx.user.id, organizationId: orgId };
  const [review, saver] = await Promise.all([getDueReview(db(), owner), getTimeSaver(db(), owner)]);
  return (
    <>
      {review && <ReviewCard r={review} />}
      {showSaver && <div className="rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-3"><TimeSaver minutes={saver.minutes} compact /></div>}
    </>
  );
}

export function DashboardExtras({ saver = true }: { saver?: boolean }) {
  return (
    // The time saver's place is kept while it loads, so the cards above it don't jump (Marco 2026-12-09).
    <Suspense fallback={saver ? <div aria-hidden className="rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-3"><div className="h-11" /></div> : null}>
      <Load saver={saver} />
    </Suspense>
  );
}
