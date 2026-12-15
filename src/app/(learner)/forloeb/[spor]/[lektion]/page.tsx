import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CourseFrame, CourseMain, Stage, WebButtonLink } from "@/components/courses/course-ui";
import { coverFor } from "@/components/platform/kurser/covers";
import { Lektion } from "@/components/platform/lektion/Lektion";
import { Icon } from "@/components/ui/icons";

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
import { chosenTool, findLesson, kursus, TOOL_NAME } from "@/server/kurser/catalog";
import { lektionView } from "@/server/kurser/lektion";
import { examMetas, openLevels } from "@/server/kurser/eksamen";
import { listFremdrift } from "@/server/kurser/fremdrift";
import { EXAM_MINUTES, levelGate } from "@/lib/kurser-eksamen";
import { NiveauLaast } from "@/components/platform/kurser/NiveauLaast";
import { AndetForloeb } from "@/components/platform/kurser/AndetForloeb";
import { canSeeKursus } from "@/lib/kurser-retning";
import { getLocale, getT } from "@/server/i18n/locale";
import { format } from "@/lib/i18n";

// Lektion in the new look (Marco 2026-12-01 reference): video frame, module lessons, tabs; the check questions are
// answered together in the module quiz (/forloeb/[spor]/modul/[modul]). Only lessons with status "klar" open; locked lessons keep greb's locked notice.

async function Lesson({ params }: { params: Promise<{ spor: string; lektion: string }> }) {
  const { spor, lektion } = await params;
  // De nye kurser (Marco 2026-12-09) går forud for de gamle forløb og eksempelkurserne.
  if (kursus(spor)) {
    const c = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/forloeb/${spor}/${lektion}`);
    const owner = { userId: c.user.id, organizationId: c.membership.organizationId };
    // Only your own tool's lessons (Marco 2026-12-15).
    const chosen = await chosenTool(db(), owner);
    const kTool = kursus(spor)!.tool;
    if (!canSeeKursus(kTool, chosen)) return <AndetForloeb chosen={chosen} other={kTool!} />;
    const done = await listFremdrift(db(), owner);
    const locale = await getLocale();
    const tp = (await getT()).learn.pages;
    const v = await lektionView(db(), owner, { firstName: firstName(c.user.name, tp.noName), jobRole: c.membership.jobRole ?? null }, spor, lektion, done, locale);
    if (!v) notFound();
    // Niveau-eksamen (Marco 2026-12-14): a level opens when the exam before it is passed and the level is opened at all.
    const found = findLesson(spor, lektion, locale)!;
    const tool = found.kursus.tool ?? chosen;
    const metas = tool ? examMetas(tool, locale) : [];
    const gate = levelGate(found.module.level, metas, done, openLevels());
    if (gate) {
      return (
        <div data-pf-cream>
          <NiveauLaast title={v.lesson.title} level={found.module.level} course={v.course} exam={gate.kind === "exam" ? { level: gate.exam.level, href: gate.exam.href } : null} />
        </div>
      );
    }
    // After the last lesson of a level in a tool course, the next step is the level's exam.
    const exam = found.kursus.tool ? metas.find((m) => m.level === found.module.level && m.available) : undefined;
    const nextLevel = found.next ? findLesson(spor, found.next.key, locale)?.module.level : undefined;
    if (exam && (nextLevel === undefined || nextLevel > exam.level) && tool) v.next = { href: exam.href, title: format(tp.examNext, { name: exam.name, tool: TOOL_NAME[tool] }), minutes: EXAM_MINUTES };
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
  const all = await getT();
  const tp = all.learn.pages;
  const learner = firstName(ctx.user.name, tp.noName);
  const t = all.courses;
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
          crumbs: { course: { label: v.course.toolName, href: base }, module: format(tp.module, { nr: v.module.nr }), lesson: format(tp.lesson, { nr: v.position }) },
          title: format(tp.lessonTitle, { nr: v.position, title: v.lesson.title }),
          lead: mod?.description ?? `${v.module.title} · ${v.lesson.minutes} min`,
          cover: coverFor(v.course.slug),
          know: v.content.know,
          tool: { name: v.course.toolName, url: v.course.toolUrl },
          module: { title: format(tp.moduleTitle, { nr: v.module.nr, title: v.module.title }), done: lessons.filter((l) => l.completed).length, total: lessons.length, quizHref },
          lessons,
          prev: v.prevSlug ? `${base}/${v.prevSlug}` : undefined,
          // After the module's last lesson: the module quiz.
          next: v.nextSlug ? `${base}/${v.nextSlug}` : quizHref,
          lessonSlug: v.lesson.slug,
          learner,
          minutes: v.lesson.minutes,
          exercise: v.position % 2 === 1
            ? { kind: "fri", task: tryIt.text, caseTask: format(tp.caseTask, { task: tryIt.text }), sandboxHref: `/sandkasse/${v.course.slug}` }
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
  const t = (await getT()).learn;
  const tp = t.pages;
  const demo = demoCourse(spor);
  const card = LAB_KURSER.find((k) => k.slug === spor);
  const before = lockedBy(spor);
  if (card && before) return <Laast title={t.lab[card.slug].t} before={{ t: t.lab[before.slug].t, href: before.href }} />;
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
          crumbs: { course: { label: t.lab[card.slug].t, href: "/forloeb" }, module: format(tp.module, { nr: 1 }), lesson: format(tp.lesson, { nr }) },
          title: format(tp.lessonTitle, { nr, title: l.t }),
          lead: demo.lead,
          cover: card.img,
          know: [...l.know],
          tool: { name: "Claude", url: "https://claude.ai" },
          module: { title: format(tp.moduleTitle, { nr: 1, title: demo.module }), done: card.done, total: demo.lessons.length, quizHref },
          lessons: demo.lessons.map((x, i) => ({ href: `${base}/${i + 1}`, nr: i + 1, title: x.t, minutes: x.min, completed: i < card.done, current: i + 1 === nr, ready: true })),
          prev: nr > 1 ? `${base}/${nr - 1}` : undefined,
          next: nr < demo.lessons.length ? `${base}/${nr + 1}` : quizHref,
          lessonSlug: `${spor}-${nr}`,
          learner: firstName(ctx.user.name, tp.noName),
          minutes: l.min,
          // Lessons alternate a free task in the chat and a light "pick one and say why" (spec: rhythm with variation).
          exercise: nr % 2 === 1
            ? { kind: "fri", task: demo.tryIt, caseTask: format(tp.demoCaseTask, { topic: l.t.toLowerCase(), task: demo.tryIt }), sandboxHref: "/sandkasse/claude" }
            : { kind: "vaelg", question: l.q, options: [...l.opts], solution: l.opts[l.a] },
        }}
        check={answerDemoQuestion.bind(null, spor, String(nr))}
      />
    </div>
  );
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
