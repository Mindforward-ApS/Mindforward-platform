import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MissionCheckIn } from "@/components/platform/lektionsflow/Mission";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { isCourseSlug } from "@/server/courses/service";
import { db } from "@/server/db";
import { getMission, getTimeSaver } from "@/server/gamification/missions";

export const metadata: Metadata = { title: "Mission" };

// Mission in real work after a module (gamification v1, spec 4): mark it done and answer a short check-in.
async function Content({ params }: { params: Promise<{ spor: string; modul: string }> }) {
  const { spor, modul } = await params;
  if (!isCourseSlug(spor) || !/^[a-z]+-m\d{2}$/.test(modul)) notFound();
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}/modul/${modul}/mission`);
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const m = await getMission(db(), owner, modul);
  if (!m || m.course.slug !== spor) notFound();
  const saver = await getTimeSaver(db(), owner);
  return (
    <MissionCheckIn
      d={{
        courseHref: `/forloeb/${spor}`,
        toolName: m.course.toolName,
        module: { nr: m.module.nr, title: m.module.title, slug: m.module.slug },
        mission: { title: m.mission.title, description: m.mission.description, minutesSaved: m.mission.minutesSaved, xp: m.mission.xp },
        moduleCompleted: m.moduleCompleted,
        checkIn: m.checkIn ? { outcome: m.checkIn.outcome, minutesSaved: m.checkIn.minutesSaved } : null,
        minutesThisMonth: saver.minutes,
      }}
    />
  );
}

export default function Page(props: PageProps<"/forloeb/[spor]/modul/[modul]/mission">) {
  return (
    <div data-pf-cream data-pf-dash>
      <Suspense>
        <Content params={props.params} />
      </Suspense>
    </div>
  );
}
