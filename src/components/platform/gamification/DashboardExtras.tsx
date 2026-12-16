import { Suspense } from "react";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { getTimeSaver } from "@/server/gamification/missions";
import { TimeSaver } from "./TimeSaver";

// Dashboard additions (gamification v1): the time saver, personal accounts only (`saver` is off in companies; it sat in
// the sidebar's AI-adoption card until that moved into Til dig, Marco 2026-12-16). The review question is retired with the old Greb courses
// (Marco 2026-12-16) until it is ported to the new courses.
async function Load({ saver: showSaver }: { saver: boolean }) {
  const ctx = await getAuthContext();
  const orgId = ctx?.session.activeOrganizationId;
  if (!ctx || !orgId) return null;
  const owner = { userId: ctx.user.id, organizationId: orgId };
  if (!showSaver) return null;
  const saver = await getTimeSaver(db(), owner);
  // Only real saved time (from mission check-ins); no "0 min" card while there is none.
  if (saver.minutes <= 0) return null;
  return <div className="rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-3"><TimeSaver minutes={saver.minutes} compact /></div>;
}

export function DashboardExtras({ saver = true }: { saver?: boolean }) {
  return (
    // Nothing while it loads: the card only shows when there is real saved time.
    <Suspense fallback={null}>
      <Load saver={saver} />
    </Suspense>
  );
}
