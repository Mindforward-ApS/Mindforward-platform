import { notFound } from "next/navigation";
import { Suspense } from "react";
import { KursusNy } from "@/components/platform/kurser/KursusNy";
import { AndetForloeb } from "@/components/platform/kurser/AndetForloeb";
import { canSeeKursus } from "@/lib/kurser-retning";
import { chosenTool, kursus, summary } from "@/server/kurser/catalog";
import { examMetas, introOnly, lockedVeil, openLevels } from "@/server/kurser/eksamen";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { getLocale } from "@/server/i18n/locale";

// Course page: /forloeb/forstaa-ai, /forloeb/chatgpt, /forloeb/claude, /forloeb/copilot — the new file-based courses
// (content/kurser/kurser.json). The old Greb courses in the database are not read any more (Marco 2026-12-16).

async function Overview({ params }: { params: Promise<{ spor: string }> }) {
  const { spor } = await params;
  const ny = kursus(spor, (await getLocale()));
  if (ny) {
    const c = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}`);
    const chosen = await chosenTool(db(), { userId: c.user.id, organizationId: c.membership.organizationId });
    // Only your own tool's course (Marco 2026-12-15): another tool's address shows where to switch.
    if (!canSeeKursus(ny.tool, chosen)) return <AndetForloeb chosen={chosen} other={ny.tool!} />;
    // Forstå AI's pictures follow the colours of the tool you work in.
    const colorTool = ny.tool ?? chosen;
    return (
      <div data-pf-cream>
        {/* Level exams of the tool you work in; Forstå AI's modules follow the same levels (Marco 2026-12-14). */}
        <KursusNy k={summary(ny)} colorTool={colorTool} exams={colorTool ? examMetas(colorTool, (await getLocale())) : []} maxOpen={openLevels()} veil={lockedVeil()} introOnly={introOnly()} />
      </div>
    );
  }
  notFound();
}

export default function CourseOverviewPage(props: PageProps<"/forloeb/[spor]">) {
  return (
    <Suspense>
      <Overview params={props.params} />
    </Suspense>
  );
}
