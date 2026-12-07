import { notFound } from "next/navigation";
import { Suspense } from "react";
import { coverFor } from "@/components/platform/kurser/covers";
import { ModulQuiz } from "@/components/platform/lektion/ModulQuiz";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { LAB_KURSER, lockedBy } from "@/components/platform/kurser/lab-kurser";
import { Laast } from "@/components/platform/lektion/Laast";
import { demoCourse } from "@/server/courses/demo-forloeb";
import { getModuleQuiz, isCourseSlug } from "@/server/courses/service";
import { db } from "@/server/db";
import { answerDemoQuestion, answerLessonQuestion } from "../../../actions";

// Modulquiz (Marco 2026-12-01 references), reached after the module's last lesson and from the lesson list: the
// lessons' check questions one by one, then the result with "Prøv det i praksis".

async function Quiz({ params }: { params: Promise<{ spor: string; modul: string }> }) {
  const { spor, modul } = await params;
  const demo = demoCourse(spor);
  if (demo) return <DemoQuiz spor={spor} />;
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

// The example courses on Kurser: the quiz from demo-forloeb; answers are checked on the server, nothing is stored.
async function DemoQuiz({ spor }: { spor: string }) {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}/modul/1`);
  const demo = demoCourse(spor);
  const card = LAB_KURSER.find((k) => k.slug === spor);
  const before = lockedBy(spor);
  if (card && before) return <Laast title={card.t} before={{ t: before.t, href: before.href }} />;
  if (!demo || !card) notFound();
  return (
    <div data-pf-cream>
      <ModulQuiz
        d={{
          courseHref: "/forloeb",
          toolName: card.t,
          module: { nr: 1, title: demo.module },
          questions: demo.lessons.map((l, i) => ({ lessonSlug: String(i + 1), lessonTitle: l.t, question: l.q, options: [...l.opts], completed: i < card.done })),
          tryIt: { text: demo.tryIt, href: "/sandkasse/claude" },
          cover: card.img,
        }}
        answer={answerDemoQuestion.bind(null, spor)}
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
