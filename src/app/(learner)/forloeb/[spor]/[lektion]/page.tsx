import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CourseFrame, CourseMain, Stage, WebButtonLink } from "@/components/courses/course-ui";
import { coverFor } from "@/components/platform/kurser/covers";
import { Lektion } from "@/components/platform/lektion/Lektion";
import { Icon } from "@/components/ui/icons";
import { getMessages } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { demoCourse } from "@/server/courses/demo-forloeb";
import { answerDemoQuestion, answerLessonQuestion } from "../../actions";
import { getCourseOverview, getLesson, isCourseSlug } from "@/server/courses/service";
import { LAB_KURSER, lockedBy } from "@/components/platform/kurser/lab-kurser";
import { Laast } from "@/components/platform/lektion/Laast";
import { db } from "@/server/db";
import { LessonFlow } from "@/components/platform/lektionsflow/LessonFlow";
import { getDemoLessonFlow, getLessonFlow } from "@/server/lessonflow/service";
import { LektionNy } from "@/components/platform/kurser/LektionNy";
import { kursus } from "@/server/kurser/catalog";
import { lektionView } from "@/server/kurser/lektion";

// Lektion in the new look (Marco 2026-12-01 reference): video frame, module lessons, tabs; the check questions are
// answered together in the module quiz (/forloeb/[spor]/modul/[modul]). Only lessons with status "klar" open; locked lessons keep greb's locked notice.

async function Lesson({ params }: { params: Promise<{ spor: string; lektion: string }> }) {
  const { spor, lektion } = await params;
  // De nye kurser (Marco 2026-12-09) går forud for de gamle forløb og eksempelkurserne.
  if (kursus(spor)) {
    const c = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}/${lektion}`);
    const v = await lektionView(db(), { userId: c.user.id, organizationId: c.membership.organizationId }, { firstName: firstName(c.user.name), jobRole: c.membership.jobRole ?? null }, spor, lektion);
    if (!v) notFound();
    return (
      <div data-pf-cream data-pf-dash>
        <LektionNy key={v.id} v={v} />
      </div>
    );
  }
  const demo = demoCourse(spor);
  if (demo) return <DemoLesson spor={spor} nr={Number(lektion)} />;
  if (!isCourseSlug(spor)) notFound();
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}/${lektion}`);
  const learner = firstName(ctx.user.name);
  const t = getMessages().courses;
  // Lesson flow v2 (Marco 2026-12-06): every lesson that can be opened uses the four-step flow (its own `flow`, or one
  // built from its content). The older lesson page below now only shows the locked notice.
  const flow = await getLessonFlow(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }, spor, lektion, ctx.membership.jobRole);
  if (flow.kind === "ok") return <div data-pf-cream data-pf-dash><LessonFlow v={flow.view} /></div>;
  const found = await getLesson(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }, spor, lektion);
  if (found.kind === "missing") notFound();
  if (found.kind === "locked") {
    return (
      <CourseFrame>
        <CourseMain narrow>
          <Stage data-testid="lesson-locked">
            <div className="flex flex-col items-start gap-4">
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-web-stage-glass text-web-coral ring-1 ring-inset ring-web-stage-line">
                <Icon name="lock" size={22} />
              </span>
              <h1 className="text-[2rem] leading-[1.1] font-normal tracking-[-0.03em] text-web-white">{t.locked.title}</h1>
              <p className="max-w-md text-[1.0625rem] text-web-stage-text">
                {found.title}. {t.locked.body}
              </p>
              <WebButtonLink href={`/forloeb/${found.courseSlug}`} look="glass" icon="arrowLeft" className="mt-2">
                {t.lesson.backToCourse}
              </WebButtonLink>
            </div>
          </Stage>
        </CourseMain>
      </CourseFrame>
    );
  }

  const v = found.view;
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const overview = await getCourseOverview(db(), owner, v.course.slug);
  const mod = overview?.levels.flatMap((l) => l.modules).find((m) => m.slug === v.module.slug);
  const base = `/forloeb/${v.course.slug}`;
  const quizHref = `${base}/modul/${v.module.slug}`;
  const lessons = (mod?.lessons ?? []).map((l, i) => ({ href: `${base}/${l.slug}`, nr: i + 1, title: l.title, minutes: l.minutes, completed: l.completed, current: l.slug === v.lesson.slug, ready: l.ready }));
  const tryIt = v.content.tryIt;

  return (
    <div data-pf-cream>
      <Lektion
        key={v.lesson.slug}
        d={{
          crumbs: { course: { label: v.course.toolName, href: base }, module: `Modul ${v.module.nr}`, lesson: `Lektion ${v.position}` },
          title: `Lektion ${v.position}: ${v.lesson.title}`,
          lead: mod?.description ?? `${v.module.title} · ${v.lesson.minutes} min`,
          cover: coverFor(v.course.slug),
          know: v.content.know,
          tool: { name: v.course.toolName, url: v.course.toolUrl },
          module: { title: `Modul ${v.module.nr}: ${v.module.title}`, done: lessons.filter((l) => l.completed).length, total: lessons.length, quizHref },
          lessons,
          prev: v.prevSlug ? `${base}/${v.prevSlug}` : undefined,
          // After the module's last lesson: the module quiz.
          next: v.nextSlug ? `${base}/${v.nextSlug}` : quizHref,
          lessonSlug: v.lesson.slug,
          learner,
          minutes: v.lesson.minutes,
          exercise: v.position % 2 === 1
            ? { kind: "fri", task: tryIt.text, caseTask: `Eksempel-case: Du arbejder i en mellemstor virksomhed. ${tryIt.text}`, sandboxHref: `/sandkasse/${v.course.slug}` }
            : { kind: "vaelg", question: v.content.quiz.question, options: v.content.quiz.options },
        }}
        check={answerLessonQuestion.bind(null, v.lesson.slug)}
      />
    </div>
  );
}

// The example courses on Kurser (LAB_KURSER + demo-forloeb): same lesson page, numbered lessons, example progress.
async function DemoLesson({ spor, nr }: { spor: string; nr: number }) {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}/${nr}`);
  const demo = demoCourse(spor);
  const card = LAB_KURSER.find((k) => k.slug === spor);
  const before = lockedBy(spor);
  if (card && before) return <Laast title={card.t} before={{ t: before.t, href: before.href }} />;
  const l = demo?.lessons[nr - 1];
  if (!demo || !card || !l) notFound();
  // Lesson flow v2 on every Kurser lesson (Marco 2026-12-06), the example courses too.
  const flow = getDemoLessonFlow(spor, nr, ctx.membership.jobRole);
  if (flow.kind === "ok") return <div data-pf-cream data-pf-dash><LessonFlow v={flow.view} /></div>;
  const base = `/forloeb/${spor}`;
  const quizHref = `${base}/modul/1`;
  return (
    <div data-pf-cream>
      <Lektion
        key={`${spor}-${nr}`}
        d={{
          crumbs: { course: { label: card.t, href: "/forloeb" }, module: "Modul 1", lesson: `Lektion ${nr}` },
          title: `Lektion ${nr}: ${l.t}`,
          lead: demo.lead,
          cover: card.img,
          know: [...l.know],
          tool: { name: "Claude", url: "https://claude.ai" },
          module: { title: `Modul 1: ${demo.module}`, done: card.done, total: demo.lessons.length, quizHref },
          lessons: demo.lessons.map((x, i) => ({ href: `${base}/${i + 1}`, nr: i + 1, title: x.t, minutes: x.min, completed: i < card.done, current: i + 1 === nr, ready: true })),
          prev: nr > 1 ? `${base}/${nr - 1}` : undefined,
          next: nr < demo.lessons.length ? `${base}/${nr + 1}` : quizHref,
          lessonSlug: `${spor}-${nr}`,
          learner: firstName(ctx.user.name),
          minutes: l.min,
          // Lessons alternate a free task in the chat and a light "pick one and say why" (spec: rhythm with variation).
          exercise: nr % 2 === 1
            ? { kind: "fri", task: demo.tryIt, caseTask: `Eksempel-case: Du arbejder i en mellemstor virksomhed og vil bruge det, du har lært om "${l.t.toLowerCase()}". ${demo.tryIt}`, sandboxHref: "/sandkasse/claude" }
            : { kind: "vaelg", question: l.q, options: [...l.opts], solution: l.opts[l.a] },
        }}
        check={answerDemoQuestion.bind(null, spor, String(nr))}
      />
    </div>
  );
}

const firstName = (n?: string | null) => (n?.trim().split(/\s+/)[0] || "").replace(/^$/, "der");

export default function LessonPage(props: PageProps<"/forloeb/[spor]/[lektion]">) {
  return (
    <Suspense>
      <Lesson params={props.params} />
    </Suspense>
  );
}
