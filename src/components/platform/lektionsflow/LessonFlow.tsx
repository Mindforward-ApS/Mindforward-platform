"use client";

// Lesson flow v2 (Marco 2026-12-06): Lær → Prøv → Quiz → Gennemført on one screen that never scrolls (only the step
// card scrolls inside). Top: breadcrumb, streak, XP and the badge counter. Under it the segmented step bar. Bottom: a
// fixed bar with Tilbage, the time left and one primary button; when the button is blocked the bar says why.
// Sofia (the tutor) sits bottom right and says one short line per step. Everything works with the keyboard alone.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon } from "@phosphor-icons/react";
import { completeLesson } from "@/app/(learner)/forloeb/flow-actions";
import { A11yButton } from "@/components/platform/gamification/A11yPanel";
import { HudPills } from "@/components/platform/gamification/HudPills";
import { gamification, useCalm } from "@/components/platform/gamification/store";
import { ORANGE_AA } from "@/components/platform/gamification/tokens";
import type { FlowView } from "@/server/lessonflow/service";
import { Done, type DoneData } from "./Done";
import { Learn } from "./Learn";
import { StepBar, STEPS, TutorBubble } from "./parts";
import { SofiaFigur, type SofiaMoment } from "./SofiaFigur";
import { Practice, type PracticeState } from "./Practice";
import { initialQuiz, Quiz, type QuizState } from "./Quiz";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n";

// Share of the lesson's time each step takes, for "ca. X min tilbage".
const WEIGHT = [0.45, 0.3, 0.25, 0];

export function LessonFlow({ v }: { v: FlowView }) {
  const calm = useCalm();
  const t = useT().learn;
  const tf = t.flow;
  const [step, setStep] = useState(0);
  const [miwa, setMiwa] = useState(v.tutorLines.learn);
  const [practice, setPractice] = useState<PracticeState>({ sends: 0, passedOnce: false });
  const [quiz, setQuiz] = useState<QuizState>(() => initialQuiz(v.quiz.length));
  const [done, setDone] = useState<DoneData | null>(null);
  const [saving, setSaving] = useState(false);
  const [nudge, setNudge] = useState(0);
  const [error, setError] = useState("");
  const started = useRef(0);
  const heading = useRef<HTMLElement>(null);
  useEffect(() => {
    started.current = Date.now();
  }, []);
  // Move focus to the new step's content so keyboard and screen-reader users land in the right place.
  useEffect(() => {
    if (step > 0) heading.current?.focus();
  }, [step, quiz.q]);

  const practiceOk = practice.sends >= v.practice.minSends && practice.passedOnce;
  const lastQ = quiz.q === v.quiz.length - 1;
  const answered = quiz.answers[quiz.q] !== null;
  const blocked = step === 1 ? (practiceOk ? "" : v.practice.blockedReason) : step === 2 && !answered ? tf.quizBlocked : "";
  // Sofia's moments: wave when the lesson opens, celebrate on Gennemført, otherwise talk when her line changes.
  const moment: { kind: SofiaMoment; key: string | number } = step === 3 ? { kind: "celebrate", key: "done" } : miwa === v.tutorLines.learn && step === 0 ? { kind: "wave", key: "open" } : { kind: "talk", key: miwa };
  const left = Math.max(0, Math.ceil(v.lesson.minutes * WEIGHT.slice(step).reduce((s, w) => s + w, 0)));

  const goStep = (s: number) => {
    setStep(s);
    setMiwa(s === 0 ? v.tutorLines.learn : s === 1 ? (practice.passedOnce ? v.practice.success : v.tutorLines.practice) : s === 2 ? v.tutorLines.quiz : v.tutorLines.done);
  };

  const finish = async () => {
    setSaving(true);
    setError("");
    const firstTryAll = quiz.wrong.every((w) => w.length === 0);
    const seconds = Math.round((Date.now() - started.current) / 1000);
    const r = await completeLesson(v.ref, { answers: quiz.answers, firstTryAll, secondsSpent: seconds });
    setSaving(false);
    if (!r.ok) {
      setError(tf.saveFailed);
      return;
    }
    const next: DoneData["next"] = v.nextHref
      ? { kind: "lesson", href: v.nextHref, title: v.nextTitle ?? t.common.nextLesson }
      : v.missionTitle
        ? { kind: "mission", href: v.missionHref, title: v.missionTitle }
        : { kind: "course", href: v.course.href, title: format(tf.backToCourse, { tool: v.course.toolName }) };
    setDone({ xpGained: r.gamification.xpGained, seconds, quiz: { right: v.quiz.length, of: v.quiz.length, firstTry: firstTryAll }, module: r.module, next, badges: r.gamification.unlockedBadges.map(({ id, name, icon, tier }) => ({ id, name, icon, tier })) });
    goStep(3);
    gamification.announce(r.gamification);
  };

  // Label in render; what it does is decided at click time (handlers only).
  const primaryLabel = step === 0 || step === 1 ? t.common.continue : step === 2 && !lastQ ? t.exam.nextQuestion : step === 2 ? (saving ? tf.saving : tf.finishLesson) : null;
  const onPrimary = () => {
    if (blocked || saving) return setNudge((n) => n + 1);
    if (step < 2) return goStep(step + 1);
    if (!lastQ) return setQuiz({ ...quiz, q: quiz.q + 1, explanation: "" });
    void finish();
  };
  const back = () => {
    if (step === 2 && quiz.q > 0) setQuiz({ ...quiz, q: quiz.q - 1, explanation: "" });
    else if (step > 0 && step < 3) goStep(step - 1);
  };

  const base = v.course.href;
  return (
    <div data-lf-root className="flex flex-col gap-3 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      {/* Top bar: breadcrumb + streak, XP, badges, accessibility */}
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <nav aria-label={t.common.breadcrumbs} className="min-w-0 flex-1">
          <ol className="flex min-w-0 items-center gap-2 text-[14px] font-medium">
            <li className="truncate"><Link href={base} className="hover:underline">{v.course.toolName}</Link></li>
            <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/55" /></li>
            <li className="truncate"><Link href={v.module.href} className="hover:underline">{format(t.lesson.crumbModule, { nr: v.module.nr, title: v.module.title })}</Link></li>
            <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/55" /></li>
            <li aria-current="page" className="shrink-0 font-semibold">{format(tf.crumbLesson, { n: v.position, total: v.total })}</li>
          </ol>
        </nav>
        <HudPills />
        <A11yButton />
      </div>

      <StepBar at={step} />

      {/* The step, with Sofia bottom right */}
      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_250px]">
        <section
          ref={heading}
          tabIndex={-1}
          aria-label={format(tf.stepAria, { n: step + 1, label: tf.steps[STEPS[step]!] })}
          className="relative min-h-0 overflow-y-auto rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-5 outline-none lg:p-6"
        >
          {step === 0 && <Learn v={v} onFormat={() => v.tutorLines.formatSwitch && setMiwa(v.tutorLines.formatSwitch)} />}
          <div hidden={step !== 1} className="h-full">
            <Practice v={v} lesson={v.ref} calm={calm} state={practice} onState={setPractice} onMiwa={setMiwa} />
          </div>
          <div hidden={step !== 2}>
            <Quiz v={v} lesson={v.ref} state={quiz} onState={setQuiz} onMiwa={setMiwa} />
          </div>
          {step === 3 && done && <Done d={done} calm={calm} />}
        </section>
        <aside className="hidden min-h-0 flex-col lg:flex" aria-label="Sofia">
          <TutorBubble line={miwa} full figure={<SofiaFigur moment={moment} calm={calm} />} />
        </aside>
      </div>
      <div className="lg:hidden"><TutorBubble line={miwa} /></div>

      {/* Bottom bar */}
      <div className="flex shrink-0 items-center gap-3 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3 py-2.5">
        {step > 0 && step < 3 ? (
          <button type="button" onClick={back} className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[#141416]/20 px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]"><ArrowLeftIcon size={15} weight="bold" aria-hidden />{t.common.back}</button>
        ) : step === 0 && v.prevHref ? (
          <Link href={v.prevHref} className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[#141416]/20 px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]"><ArrowLeftIcon size={15} weight="bold" aria-hidden />{tf.prevLesson}</Link>
        ) : (
          <Link href={base} className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[#141416]/20 px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]"><ArrowLeftIcon size={15} weight="bold" aria-hidden />{v.course.toolName}</Link>
        )}
        <div className="min-w-0 flex-1 text-center text-[13.5px]">
          <p id="lf-reason" role="status" key={nudge} className={`font-semibold ${blocked ? "text-heading" : "text-heading/70"} ${nudge && !calm ? "gm-hop" : ""}`}>
            {error || blocked || (step < 3 ? format(t.lesson.minutesLeft, { n: left }) : t.lesson.wellDone)}
          </p>
        </div>
        {primaryLabel ? (
          <button
            type="button"
            onClick={onPrimary}
            aria-disabled={blocked || saving ? true : undefined}
            aria-describedby={blocked ? "lf-reason" : undefined}
            className={`inline-flex h-11 items-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white ${blocked || saving ? "opacity-50" : "hover:brightness-110"}`}
            style={{ background: ORANGE_AA }}
          >
            {primaryLabel}<ArrowRightIcon size={15} weight="bold" aria-hidden />
          </button>
        ) : done ? (
          <Link href={done.next.href} className="inline-flex h-11 items-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white hover:brightness-110" style={{ background: ORANGE_AA }}>
            {done.next.kind === "lesson" ? t.common.nextLesson : done.next.kind === "mission" ? tf.toMission : tf.toCourse}<ArrowRightIcon size={15} weight="bold" aria-hidden />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
