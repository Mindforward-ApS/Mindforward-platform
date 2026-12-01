import { notFound } from "next/navigation";
import { Suspense } from "react";
import { coverFor } from "@/components/platform/kurser/covers";
import { ModulQuiz } from "@/components/platform/lektion/ModulQuiz";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getModuleQuiz, isCourseSlug } from "@/server/courses/service";
import { db } from "@/server/db";
import { answerLessonQuestion } from "../../../actions";

// Modulquiz (Marco 2026-12-01 references), reached after the module's last lesson and from the lesson list: the
// lessons' check questions one by one, then the result with "Prøv det i praksis".

async function Quiz({ params }: { params: Promise<{ spor: string; modul: string }> }) {
  const { spor, modul } = await params;
  if (!isCourseSlug(spor)) notFound();
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}/modul/${modul}`);
  const q = await getModuleQuiz(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }, spor, modul);
  if (!q) notFound();
  return (
    <div data-pf-cream>
      <ModulQuiz
        d={{
          courseHref: `/forloeb/${q.courseSlug}`,
          toolName: q.toolName,
          module: { nr: q.module.nr, title: q.module.title },
          questions: q.questions,
          tryIt: q.tryIt && { text: q.tryIt.text, href: q.tryIt.where === "oevemiljoe" ? `/sandkasse/${q.courseSlug}` : undefined },
          cover: coverFor(q.courseSlug),
        }}
        answer={answerLessonQuestion}
      />
    </div>
  );
}

export default function ModulePage(props: PageProps<"/forloeb/[spor]/modul/[modul]">) {
  return (
    <Suspense>
      <Quiz params={props.params} />
    </Suspense>
  );
}
