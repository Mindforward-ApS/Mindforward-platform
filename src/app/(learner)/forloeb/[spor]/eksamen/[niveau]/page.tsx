import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Eksamen } from "@/components/platform/kurser/Eksamen";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { chosenTool, TOOL_NAME } from "@/server/kurser/catalog";
import { AndetForloeb } from "@/components/platform/kurser/AndetForloeb";
import { canSeeKursus } from "@/lib/kurser-retning";
import { learnerRetning } from "@/server/kurser/retning";
import { examAccess, examTask, isTool } from "@/server/kurser/eksamen";
import { getLocale } from "@/server/i18n/locale";

// Niveau-eksamen (Marco 2026-12-14): /forloeb/<værktøj>/eksamen/<niveau>. The last step of each level: 10 questions
// and one written task graded by Sofia. Locked until the level's lessons are done; never skipped.

async function Exam({ params }: { params: Promise<{ spor: string; niveau: string }> }) {
  const { spor, niveau } = await params;
  const level = Number(niveau);
  if (!isTool(spor) || !Number.isInteger(level) || level < 1 || level > 5) notFound();
  const c = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}/eksamen/${level}`);
  // Only the exams of your own tool (Marco 2026-12-15).
  const chosen = await chosenTool(db(), { userId: c.user.id, organizationId: c.membership.organizationId });
  if (!canSeeKursus(spor, chosen)) return <AndetForloeb chosen={chosen} other={spor} />;
  const a = await examAccess(db(), { userId: c.user.id, organizationId: c.membership.organizationId }, spor, level, (await getLocale()));
  if (!a) notFound();
  const owner = { userId: c.user.id, organizationId: c.membership.organizationId };
  // The example is the role variant for the learner's stilling when the bank has one.
  const task = examTask(spor, level, (await getLocale()), (await learnerRetning(db(), owner)).variant);
  return (
    <div data-pf-cream data-pf-dash>
      <Eksamen
        key={`${spor}-${level}`}
        v={{
          slug: spor,
          tool: TOOL_NAME[spor],
          courseHref: `/forloeb/${spor}`,
          level,
          name: a.meta.name,
          cert: a.meta.cert,
          module: a.meta.lastModule,
          status: a.status,
          missing: a.missing,
          blockedBy: a.blockedBy ? { level: a.blockedBy.level, name: a.blockedBy.name, href: a.blockedBy.href } : null,
          task: a.status === "ready" || a.status === "passed" ? task : null,
        }}
      />
    </div>
  );
}

export default function ExamPage(props: PageProps<"/forloeb/[spor]/eksamen/[niveau]">) {
  return (
    <Suspense>
      <Exam params={props.params} />
    </Suspense>
  );
}
