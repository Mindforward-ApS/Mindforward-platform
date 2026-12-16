import { notFound } from "next/navigation";
import { Suspense } from "react";

import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { LektionNy } from "@/components/platform/kurser/LektionNy";
import { chosenTool, findLesson, kursus, TOOL_NAME } from "@/server/kurser/catalog";
import { lektionView } from "@/server/kurser/lektion";
import { examMetas, introOnly, openLevels } from "@/server/kurser/eksamen";
import { listFremdrift } from "@/server/kurser/fremdrift";
import { EXAM_MINUTES, moduleGate } from "@/lib/kurser-eksamen";
import { NiveauLaast } from "@/components/platform/kurser/NiveauLaast";
import { AndetForloeb } from "@/components/platform/kurser/AndetForloeb";
import { canSeeKursus } from "@/lib/kurser-retning";
import { getLocale, getT } from "@/server/i18n/locale";
import { format } from "@/lib/i18n";

// A lesson in the new file-based courses (content/kurser, Marco 2026-12-09). Nothing here reads the old Greb courses in
// the database any more (Marco 2026-12-16).

async function Lesson({ params }: { params: Promise<{ spor: string; lektion: string }> }) {
  const { spor, lektion } = await params;
  if (kursus(spor)) {
    const c = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}/${lektion}`);
    const owner = { userId: c.user.id, organizationId: c.membership.organizationId };
    // Independent reads in one round trip (speed, 2026-12-16): the tool, progress, the learner's own choice of format
    // (a stored preference only; without one the video comes first) and the language.
    const [chosen, done, pref, locale, m] = await Promise.all([
      chosenTool(db(), owner),
      listFremdrift(db(), owner),
      db().learnerPreference.findUnique({ where: { userId: c.user.id }, select: { learnFormat: true } }),
      getLocale(),
      getT(),
    ]);
    // Only your own tool's lessons (Marco 2026-12-15).
    const kTool = kursus(spor)!.tool;
    if (!canSeeKursus(kTool, chosen)) return <AndetForloeb chosen={chosen} other={kTool!} />;
    const startText = pref?.learnFormat === "read";
    const tp = m.learn.pages;
    const v = await lektionView(db(), owner, { firstName: firstName(c.user.name, tp.noName), jobRole: c.membership.jobRole ?? null }, spor, lektion, done, locale);
    if (!v) notFound();
    // Niveau-eksamen (Marco 2026-12-14): a level opens when the exam before it is passed and the level is opened at all.
    const found = findLesson(spor, lektion, locale)!;
    const tool = found.kursus.tool ?? chosen;
    const metas = tool ? examMetas(tool, locale) : [];
    const intro = introOnly();
    const gate = moduleGate(found.module.nr, found.module.level, metas, done, openLevels(), intro);
    if (gate) {
      return (
        <div data-pf-cream>
          <NiveauLaast title={v.lesson.title} level={found.module.level} course={v.course} moduleOnly={intro && found.module.nr !== 1} exam={gate.kind === "exam" ? { level: gate.exam.level, href: gate.exam.href } : null} />
        </div>
      );
    }
    // After the last lesson of a level in a tool course, the next step is the level's exam.
    const exam = found.kursus.tool ? metas.find((m) => m.level === found.module.level && m.available) : undefined;
    const nextLevel = found.next ? findLesson(spor, found.next.key, locale)?.module.level : undefined;
    if (exam && (nextLevel === undefined || nextLevel > exam.level) && tool) v.next = { href: exam.href, title: format(tp.examNext, { name: exam.name, tool: TOOL_NAME[tool] }), minutes: EXAM_MINUTES };
    return (
      <div data-pf-cream data-pf-dash>
        <LektionNy key={v.id} v={v} startText={startText} />
      </div>
    );
  }
  // Only the new courses have lessons. The old Greb courses in the database and the example courses are gone
  // (Marco 2026-12-16): any other address is a 404.
  notFound();
}

/** The learner's first name; `fallback` ("der" / "there") when the account has no name. */
const firstName = (n: string | null | undefined, fallback: string) => (n?.trim().split(/\s+/)[0] || "").replace(/^$/, fallback);

export default function LessonPage(props: PageProps<"/forloeb/[spor]/[lektion]">) {
  return (
    <Suspense>
      <Lesson params={props.params} />
    </Suspense>
  );
}
