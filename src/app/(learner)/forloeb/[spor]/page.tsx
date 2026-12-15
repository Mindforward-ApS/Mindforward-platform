import { notFound } from "next/navigation";
import { Suspense } from "react";
import { KursusSide } from "@/components/platform/kurser/KursusSide";
import { KursusNy } from "@/components/platform/kurser/KursusNy";
import { chosenTool, kursus, summary } from "@/server/kurser/catalog";
import { examMetas, openLevels } from "@/server/kurser/eksamen";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getCourseOverview, isCourseSlug } from "@/server/courses/service";
import { db } from "@/server/db";
import { courseView } from "@/server/platform/views";
import { getLocale } from "@/server/i18n/locale";

// Course page: /forloeb/chatgpt, /forloeb/claude, /forloeb/copilot, in the approved platform course layout.
// Every figure is computed from the data.

async function Overview({ params }: { params: Promise<{ spor: string }> }) {
  const { spor } = await params;
  // De nye kurser (Marco 2026-12-09) går forud for de gamle forløb med samme adresse.
  const ny = kursus(spor, (await getLocale()));
  if (ny) {
    const c = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}`);
    // Forstå AI's pictures follow the colours of the tool you work in.
    const colorTool = ny.tool ?? (await chosenTool(db(), { userId: c.user.id, organizationId: c.membership.organizationId }));
    return (
      <div data-pf-cream>
        {/* Level exams of the tool you work in; Forstå AI's modules follow the same levels (Marco 2026-12-14). */}
        <KursusNy k={summary(ny)} colorTool={colorTool} exams={colorTool ? examMetas(colorTool, (await getLocale())) : []} maxOpen={openLevels()} />
      </div>
    );
  }
  if (!isCourseSlug(spor)) notFound();
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}`);
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const course = await getCourseOverview(db(), owner, spor);
  if (!course) notFound();
  return <KursusSide course={courseView(course)} disclaimer={course.disclaimer} />;
}

export default function CourseOverviewPage(props: PageProps<"/forloeb/[spor]">) {
  return (
    <Suspense>
      <Overview params={props.params} />
    </Suspense>
  );
}
