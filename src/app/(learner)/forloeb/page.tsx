import { Suspense } from "react";
import { KurserNy } from "@/components/platform/kurser/KurserNy";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { chosenTool, summary, visibleKurser } from "@/server/kurser/catalog";
import { getLocale } from "@/server/i18n/locale";
import { learningTime } from "@/server/kurser/oversigt";
import { examMetas, introOnly, lockedVeil, openLevels } from "@/server/kurser/eksamen";

// Kurser (Marco 2026-12-09): de nye kurser fra Nicholas' lektionsskabelon. Forstå AI for alle, og kun kurset til det
// værktøj, man har valgt (ChatGPT, Claude eller Copilot). Valget kan skiftes på siden.

async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/forloeb");
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const [tool, learning, locale] = await Promise.all([chosenTool(db(), owner), learningTime(db(), owner), getLocale()]);
  return (
    <div data-pf-cream>
      <KurserNy key={tool ?? "ingen"} tool={tool} learning={learning} maxOpen={openLevels()} exams={tool ? examMetas(tool, locale) : []} veil={lockedVeil()} introOnly={introOnly()} kurser={visibleKurser(tool, locale).map(summary)} />
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense>
      <Content />
    </Suspense>
  );
}
