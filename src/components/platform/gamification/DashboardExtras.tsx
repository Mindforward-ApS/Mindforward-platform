import { Suspense } from "react";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { getDueReview, getTimeSaver } from "@/server/gamification/missions";
import { ReviewCard } from "./ReviewCard";
import { TimeSaver } from "./TimeSaver";

// Dashboard additions (gamification v1): Sofia's review question when one is due, and the time saver.
async function Load() {
  const ctx = await getAuthContext();
  const orgId = ctx?.session.activeOrganizationId;
  if (!ctx || !orgId) return null;
  const owner = { userId: ctx.user.id, organizationId: orgId };
  const [review, saver] = await Promise.all([getDueReview(db(), owner), getTimeSaver(db(), owner)]);
  return (
    <>
      {review && <ReviewCard r={review} />}
      <div className="rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white p-3"><TimeSaver minutes={saver.minutes} compact /></div>
    </>
  );
}

export function DashboardExtras() {
  return (
    <Suspense fallback={null}>
      <Load />
    </Suspense>
  );
}
