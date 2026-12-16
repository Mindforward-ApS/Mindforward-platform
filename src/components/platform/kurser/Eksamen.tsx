"use client";

// Niveau-eksamen (Marco 2026-12-14) in the lesson's approved layout (LektionNy): breadcrumbs, the step bar, the step in
// a white card with Sofia beside it and Tilbage / one primary button under her. Steps: Start, Spørgsmål (one per
// screen), Opgave (written, no hints), Resultat. The answers are scored on the server when the learner hands in.
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon, CheckIcon, LockSimpleIcon } from "@phosphor-icons/react";
import { useCalm } from "@/components/platform/gamification/store";
import { SofiaFigur, type SofiaMoment } from "@/components/platform/lektionsflow/SofiaFigur";
import { TutorBubble } from "@/components/platform/lektionsflow/parts";
import { afleverEksamen, startEksamen, type EksamenResultat } from "@/app/(learner)/forloeb/[spor]/eksamen/[niveau]/actions";
import { EXAM_MINUTES, EXAM_PASS_MIN, EXAM_QUESTIONS, examItem, type ExamLesson, type ExamStatus } from "@/lib/kurser-eksamen";
import { markerEksamenLokalt } from "./kursus-fremdrift";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const LINE = "var(--pf-ebe4e0)";
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BTN = "inline-flex h-10 max-lg:h-11 items-center gap-2 whitespace-nowrap rounded-[8px] px-5 text-[13.5px] font-semibold text-pf-white";
const GHOST = "inline-flex h-10 max-lg:h-11 items-center gap-2 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30";

export interface EksamenView {
  slug: "chatgpt" | "claude" | "copilot";
  tool: string;
  courseHref: string;
  level: number;
  name: string;
  cert: string;
  module: number | null;
  status: ExamStatus;
  missing: ExamLesson[];
  blockedBy: { level: number; name: string; href: string } | null;
  task: { title: string; own: string; example: string } | null;
}

type Phase = "intro" | "questions" | "task" | "result";
const PHASES: { id: Phase }[] = [{ id: "intro" }, { id: "questions" }, { id: "task" }, { id: "result" }];

function Kicker({ children }: { children: React.ReactNode }) {
  return <span className="block text-[12px] font-bold tracking-[0.06em] text-heading/55 uppercase">{children}</span>;
}

export function Eksamen({ v }: { v: EksamenView }) {
  const open = v.status === "ready" || v.status === "passed";
  return open && v.task ? <Flow v={v} task={v.task} /> : <Closed v={v} />;
}

// ── Not open yet: locked (lessons missing), blocked (an earlier exam), soon (lessons not written), closed (not opened) ──
function Closed({ v }: { v: EksamenView }) {
  const calm = useCalm();
  const t = useT();
  const te = t.learn.exam;
  const line =
    v.status === "locked"
      ? format(te.lineLocked, { level: v.level, missing: v.missing.length === 1 ? te.missingOne : format(te.missingMany, { n: v.missing.length }) })
      : v.status === "blocked" && v.blockedBy
        ? format(te.lineBlocked, { prev: v.blockedBy.level, level: v.level })
        : v.status === "closed"
          ? format(te.lineClosed, { level: v.level })
          : format(te.lineSoon, { level: v.level });
  return (
    <Frame v={v} phase={null} line={line} moment={{ kind: "talk", key: line }} calm={calm} controls={(stacked) => <Controls stacked={stacked} back={<BackToCourse v={v} />} status="" next={v.status === "blocked" && v.blockedBy ? <Link href={v.blockedBy.href} className={`${BTN} hover:brightness-105`} style={{ background: ORANGE }}>{format(te.toExamLevel, { level: v.blockedBy.level })}<ArrowRightIcon size={15} weight="bold" aria-hidden /></Link> : null} />}>
      <div className="flex flex-col gap-4">
        <Kicker>{format(te.kicker, { level: v.level })}</Kicker>
        <h1 className="text-[clamp(22px,3vh,28px)] leading-tight font-semibold tracking-[-0.02em]">{v.name}</h1>
        <p className="flex items-center gap-2 text-[15px] text-heading/75">
          <LockSimpleIcon size={16} weight="bold" aria-hidden />
          {v.status === "locked" ? te.noteLocked : v.status === "blocked" && v.blockedBy ? format(te.noteBlocked, { level: v.blockedBy.level }) : v.status === "closed" ? te.noteClosed : te.noteSoon}
        </p>
        {v.status === "locked" && (
          <ul className="divide-y divide-[#f0f0f2] rounded-[10px] border border-[#e6e6e9]">
            {v.missing.map((l) => (
              <li key={l.id}>
                <Link href={l.href} className="flex items-center gap-3 px-3 py-2 hover:bg-[#f7f7f8]">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#f4f4f6] text-[12px] font-semibold text-heading/70">{l.nr}</span>
                  <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">{l.title}</span>
                  <span className="shrink-0 text-[12.5px] text-heading/55">{l.course}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Frame>
  );
}

// ── The exam itself ───────────────────────────────────────────────────────────────────────────────────────────
type Draw = { token: string; questions: { question: string; options: string[] }[] };

function Flow({ v, task }: { v: EksamenView; task: NonNullable<EksamenView["task"]> }) {
  const calm = useCalm();
  const t = useT();
  const te = t.learn.exam;
  const [phase, setPhase] = useState<Phase>("intro");
  const [draw, setDraw] = useState<Draw | null>(null);
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [variant, setVariant] = useState<"own" | "example">("own");
  const [text, setText] = useState("");
  const [notice, setNotice] = useState("");
  const [result, setResult] = useState<EksamenResultat | null>(null);
  const [pending, start] = useTransition();
  const [nudge, setNudge] = useState(0);
  const card = useRef<HTMLElement>(null);

  useEffect(() => {
    card.current?.scrollTo({ top: 0 });
    card.current?.focus({ preventScroll: true });
  }, [phase, qi]);

  const begin = () =>
    start(async () => {
      setNotice("");
      const r = await startEksamen({ slug: v.slug, level: v.level });
      if (!r.ok) return setNotice(r.error === "NOT_OPEN" ? te.errors.notOpen : te.errors.startFailed);
      setDraw(r);
      setAnswers(r.questions.map(() => null));
      setQi(0);
      setText("");
      setResult(null);
      setPhase("questions");
    });

  const handIn = () =>
    start(async () => {
      if (!draw) return;
      setNotice("");
      const r = await afleverEksamen({ slug: v.slug, level: v.level, token: draw.token, answers, variant, answer: text.trim() });
      if (!r.ok) {
        if (r.error === "PII") return setNotice(te.errors.pii);
        if (r.error === "AI_UNAVAILABLE") return setNotice(te.errors.ai);
        if (r.error === "EXPIRED") return setNotice(te.errors.expired);
        if (r.error === "USED") return setNotice(te.errors.used);
        return setNotice(te.errors.handInFailed);
      }
      setResult(r);
      if (r.passed) markerEksamenLokalt(examItem(v.slug, v.level));
      setPhase("result");
    });

  const q = draw?.questions[qi];
  const at = PHASES.findIndex((p) => p.id === phase);
  const progress = phase === "questions" && draw ? (qi + 1) / draw.questions.length : 1;

  const line = (() => {
    if (pending && phase === "task") return te.sofia.reading;
    if (notice) return notice;
    if (phase === "intro") return v.status === "passed" ? format(te.sofia.introPassed, { level: v.level }) : format(te.sofia.intro, { level: v.level, minutes: EXAM_MINUTES });
    if (phase === "questions") return qi === 0 ? te.sofia.firstQuestion : te.sofia.laterQuestion;
    if (phase === "task") return te.sofia.task;
    if (!result) return "";
    if (result.passed) return format(te.sofia.passed, { level: v.level });
    return result.task.feedback || te.sofia.failed;
  })();
  const moment: { kind: SofiaMoment; key: string | number } = phase === "result" && result?.passed ? { kind: "celebrate", key: "done" } : phase === "intro" ? { kind: "wave", key: "open" } : { kind: "talk", key: line };

  const blocked = phase === "questions" ? (answers[qi] === null || answers[qi] === undefined ? te.blockedPick : "") : phase === "task" ? (text.trim().length < 20 ? te.blockedWrite : "") : "";
  const goNext = () => {
    if (blocked) return setNudge((n) => n + 1);
    if (phase === "intro") return begin();
    if (phase === "questions") return qi < (draw?.questions.length ?? 0) - 1 ? setQi(qi + 1) : setPhase("task");
    if (phase === "task") return handIn();
  };
  const goBack = () => {
    setNotice("");
    if (phase === "questions") return qi > 0 ? setQi(qi - 1) : null;
    if (phase === "task") {
      setQi((draw?.questions.length ?? 1) - 1);
      setPhase("questions");
    }
  };

  const back =
    phase === "task" || (phase === "questions" && qi > 0) ? (
      <button type="button" onClick={goBack} disabled={pending} className={GHOST}>
        <ArrowLeftIcon size={15} weight="bold" aria-hidden />
        {t.learn.common.back}
      </button>
    ) : (
      <BackToCourse v={v} />
    );
  const nextLabel = phase === "intro" ? (pending ? te.starting : te.start) : phase === "questions" ? (q && qi === (draw?.questions.length ?? 0) - 1 ? te.toTask : te.nextQuestion) : pending ? te.sofiaReading : te.handIn;
  const next =
    phase === "result" ? (
      result?.passed ? (
        <Link href={v.courseHref} className={`${BTN} hover:brightness-105`} style={{ background: ORANGE }}>
          {t.learn.common.toCourse}
          <ArrowRightIcon size={15} weight="bold" aria-hidden />
        </Link>
      ) : (
        <button type="button" onClick={begin} disabled={pending} className={`${BTN} hover:brightness-105`} style={{ background: ORANGE }}>
          {pending ? te.starting : te.tryAgain}
          <ArrowRightIcon size={15} weight="bold" aria-hidden />
        </button>
      )
    ) : (
      <button type="button" onClick={goNext} disabled={pending} aria-disabled={blocked ? true : undefined} aria-describedby={blocked ? "ek-reason" : undefined} className={`${BTN} ${blocked || pending ? "opacity-50" : "hover:brightness-105"}`} style={{ background: ORANGE }}>
        {nextLabel}
        <ArrowRightIcon size={15} weight="bold" aria-hidden />
      </button>
    );
  const status =
    blocked && nudge
      ? blocked
      : phase === "questions" && draw
        ? format(te.questionOf, { n: qi + 1, total: draw.questions.length })
        : phase === "intro"
          ? format(te.about, { minutes: EXAM_MINUTES })
          : phase === "task"
            ? te.lastStep
            : result
              ? format(te.correctOf, { correct: result.correct, total: result.total })
              : "";

  return (
    <Frame
      v={v}
      phase={{ at, progress }}
      line={line}
      moment={moment}
      calm={calm}
      cardRef={card}
      controls={(stacked) => <Controls stacked={stacked} back={back} next={next} status={status} nudge={blocked ? nudge : 0} calm={calm} />}
    >
      {phase === "intro" && <Intro v={v} />}
      {phase === "questions" && q && (
        <fieldset key={qi} className="flex flex-col gap-3">
          <Kicker>{format(te.questionOf, { n: qi + 1, total: draw!.questions.length })}</Kicker>
          <legend className="sr-only">{format(te.questionLegend, { n: qi + 1 })}</legend>
          <p className="mb-1 text-[clamp(16px,2.2vh,18px)] leading-snug font-semibold">{q.question}</p>
          {q.options.map((o, oi) => {
            const on = answers[qi] === oi;
            return (
              <label key={oi} className={`flex cursor-pointer items-center gap-3 rounded-[10px] border-[1.5px] px-4 py-3 text-[15px] leading-snug transition has-focus-visible:ring-2 has-focus-visible:ring-[#141416]/20 ${on ? "border-[#141416]/35 bg-[#f4f4f6]" : "border-[#e6e6e9] hover:border-[#141416]/25"}`}>
                <input type="radio" name={`q${qi}`} className="sr-only" checked={on} onChange={() => setAnswers((a) => a.map((x, i) => (i === qi ? oi : x)))} />
                <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${on ? "border-[#6b6b73]" : "border-[#d4d4d8]"}`}>{on && <span className="size-2.5 rounded-full bg-[#6b6b73]" />}</span>
                {o}
              </label>
            );
          })}
        </fieldset>
      )}
      {phase === "task" && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Kicker>{format(te.taskKicker, { title: task.title })}</Kicker>
            <div role="group" aria-label={te.taskGroup} className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
              {(["own", "example"] as const).map((x) => (
                <button key={x} type="button" aria-pressed={variant === x} onClick={() => setVariant(x)} disabled={pending} className={`h-6 max-lg:h-10 rounded-[6px] px-2 max-lg:px-3 text-[12px] max-lg:text-[14px] font-semibold transition ${variant === x ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}>
                  {x === "own" ? te.own : te.example}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[15.5px] leading-relaxed font-medium">{variant === "own" ? task.own : task.example}</p>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-heading/75">{te.answer}</span>
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={7} readOnly={pending} maxLength={4000} placeholder={te.answerPlaceholder} className="w-full resize-none rounded-[10px] border border-[#e6e6e9] bg-pf-white px-3.5 py-3 text-[15px] leading-relaxed outline-none focus:border-[#141416]/35 focus:ring-2 focus:ring-[#141416]/10" />
          </label>
          {notice && <p role="status" className="rounded-[10px] bg-[#f4f4f6] px-4 py-3 text-[14px] leading-relaxed text-heading">{notice}</p>}
        </div>
      )}
      {phase === "intro" && notice && <p role="status" className="mt-4 rounded-[10px] bg-[#f4f4f6] px-4 py-3 text-[14px] leading-relaxed text-heading">{notice}</p>}
      {phase === "result" && result && <Result v={v} r={result} notice={notice} />}
    </Frame>
  );
}

function Intro({ v }: { v: EksamenView }) {
  const t = useT();
  const te = t.learn.exam;
  const rows = [format(te.introQuestions, { n: EXAM_QUESTIONS }), te.introTask, format(te.introPass, { min: EXAM_PASS_MIN }), te.introHints];
  return (
    <div className="flex flex-col gap-4">
      <Kicker>{format(te.kicker, { level: v.level })}</Kicker>
      <h1 className="text-[clamp(22px,3vh,28px)] leading-tight font-semibold tracking-[-0.02em]">{v.name}</h1>
      <p className="text-[15px] leading-relaxed text-heading/75">{format(te.introLead, { level: v.level, minutes: EXAM_MINUTES })}</p>
      <ul className="flex flex-col gap-2">
        {rows.map((r) => (
          <li key={r} className="flex gap-2.5 text-[15px] leading-relaxed text-heading/90">
            <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ background: "#141416", opacity: 0.55 }} />
            {r}
          </li>
        ))}
      </ul>
      <div className="mt-1 w-full rounded-[10px] border border-[#e6e6e9] px-4 py-3">
        <span className="block text-[12px] font-semibold text-heading/55">{te.certLabel}</span>
        <b className="text-[16px]">{v.cert}</b>
      </div>
    </div>
  );
}

function Result({ v, r, notice }: { v: EksamenView; r: EksamenResultat; notice: string }) {
  // One link per lesson to take again (several wrong answers can point to the same lesson).
  const retake = [...new Map(r.wrong.flatMap((w) => (w.lesson ? [[w.lesson.href, w.lesson] as const] : []))).values()];
  const t = useT();
  const te = t.learn.exam;
  if (r.passed)
    return (
      <div className="flex flex-col items-start gap-4 py-2">
        <span className="grid size-14 place-items-center rounded-full text-white" style={{ background: BAR }}>
          <CheckIcon size={26} weight="bold" />
        </span>
        <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.02em]">{format(te.passedTitle, { level: v.level, name: v.name })}</h2>
        <p className="text-[15.5px] leading-relaxed text-heading/80">{format(te.passedBody, { correct: r.correct, total: r.total })}</p>
        <div className="w-full rounded-[10px] border border-[#e6e6e9] px-4 py-3">
          <span className="block text-[12px] font-semibold text-heading/55">{format(te.certLevel, { level: v.level })}</span>
          <b className="text-[16px]">{v.cert}</b>
        </div>
        {notice && <p role="status" className="text-[14px] text-heading/70">{notice}</p>}
      </div>
    );
  return (
    <div className="flex flex-col gap-4">
      <Kicker>{te.resultKicker}</Kicker>
      <h2 className="text-[24px] leading-tight font-semibold tracking-[-0.02em]">{te.failedTitle}</h2>
      <p className="text-[15px] leading-relaxed text-heading/80">
        {format(te.failedScore, { correct: r.correct, total: r.total, need: r.correct >= EXAM_PASS_MIN ? "" : format(te.failedNeed, { min: EXAM_PASS_MIN }), task: r.task.passed ? te.taskPassed : te.taskFailed })}
      </p>
      {retake.length > 0 && (
        <div className="rounded-[10px] border border-[#e6e6e9] p-3">
          <span className="block px-1 pb-1 text-[12px] font-semibold text-heading/55">{te.retake}</span>
          <ul className="divide-y divide-[#f0f0f2]">
            {retake.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex items-center gap-3 rounded-[8px] px-1.5 py-2 hover:bg-[#f7f7f8]">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#f4f4f6] text-[12px] font-semibold text-heading/70">{l.nr}</span>
                  <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">{l.title}</span>
                  <span className="shrink-0 text-[12.5px] text-heading/55">{l.course}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {!r.task.passed && (
        <div className="rounded-[10px] border border-[#e6e6e9] p-3">
          <span className="block px-1 pb-1 text-[12px] font-semibold text-heading/55">{te.taskHeading}</span>
          <ul className="flex flex-col gap-1.5 px-1">
            {r.task.criteria.map((c) => (
              <li key={c.id} className="flex items-start gap-3 text-[13.5px] leading-snug">
                <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${c.met ? "text-white" : "border-2 border-[#d4d4d8]"}`} style={c.met ? { background: "#2f9b67" } : undefined}>{c.met && <CheckIcon size={12} weight="bold" />}</span>
                <span>
                  <span className="font-semibold">{c.text}</span>
                  <span className="sr-only">{c.met ? t.learn.common.met : t.learn.common.missing}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="text-[14px] text-heading/65">{te.again}</p>
    </div>
  );
}

// ── Shared frame (the lesson's layout) ───────────────────────────────────────────────────────────────────────
function BackToCourse({ v }: { v: EksamenView }) {
  return (
    <Link href={v.courseHref} className={GHOST}>
      <ArrowLeftIcon size={15} weight="bold" aria-hidden />
      {v.tool}
    </Link>
  );
}

function Controls({ stacked, back, next, status, nudge = 0, calm = false }: { stacked: boolean; back: React.ReactNode; next: React.ReactNode; status: string; nudge?: number; calm?: boolean }) {
  const s = (
    <p id={stacked ? "ek-reason" : undefined} role="status" key={nudge} className={`${stacked ? "text-center" : "min-w-0 flex-1 text-center"} text-[13.5px] font-semibold ${nudge ? "text-heading" : "text-heading/70"} ${nudge && !calm ? "gm-hop" : ""}`}>
      {status}
    </p>
  );
  return stacked ? (
    <div className="flex shrink-0 flex-col gap-2.5">
      {s}
      <div className={`grid gap-2 [&>*]:justify-center ${next ? "grid-cols-2" : "grid-cols-1"}`}>
        {back}
        {next}
      </div>
    </div>
  ) : (
    <div className="flex shrink-0 items-center gap-3">
      {back}
      {s}
      {next}
    </div>
  );
}

function Frame({
  v,
  phase,
  line,
  moment,
  calm,
  controls,
  cardRef,
  children,
}: {
  v: EksamenView;
  phase: { at: number; progress: number } | null;
  line: string;
  moment: { kind: SofiaMoment; key: string | number };
  calm: boolean;
  controls: (stacked: boolean) => React.ReactNode;
  cardRef?: React.RefObject<HTMLElement | null>;
  children: React.ReactNode;
}) {
  const t = useT();
  const te = t.learn.exam;
  return (
    <div className="flex flex-col gap-3 text-heading pt-2 lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <nav aria-label={t.learn.common.breadcrumbs} className="min-w-0 shrink-0">
        <ol className="flex min-w-0 items-center gap-2 text-[14px] font-medium">
          <li className="truncate">
            <Link href={v.courseHref} className="hover:underline">{v.tool}</Link>
          </li>
          {v.module !== null && (
            <>
              <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/55" /></li>
              <li className="truncate">
                <Link href={`${v.courseHref}#modul-${v.module}`} className="hover:underline">{format(te.crumbLevel, { level: v.level, name: v.name })}</Link>
              </li>
            </>
          )}
          <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/55" /></li>
          <li aria-current="page" className="shrink-0 font-semibold">{te.exam}</li>
        </ol>
      </nav>

      {phase && (
        <ol aria-label={te.stepsAria} className="grid shrink-0 gap-2" style={{ gridTemplateColumns: `repeat(${PHASES.length}, minmax(0, 1fr))` }}>
          {PHASES.map((s, i) => {
            const done = i < phase.at, now = i === phase.at;
            return (
              <li key={s.id} aria-current={now ? "step" : undefined} className="min-w-0">
                <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-[#ececef]">
                  <span className="block h-full rounded-full transition-[width]" style={{ width: done ? "100%" : now ? `${Math.max(8, phase.progress * 100)}%` : "0%", background: now ? BAR : done ? "#141416" : undefined, opacity: done ? 0.75 : 1 }} />
                </span>
                <span className={`mt-1.5 flex items-center gap-1 truncate text-[12.5px] ${now ? "font-bold text-heading" : done ? "font-medium text-heading/75" : "text-heading/60"}`}>
                  {done && <CheckIcon size={12} weight="bold" aria-hidden />}
                  {i + 1}. {te.phases[s.id]}
                  <span className="sr-only">{done ? t.learn.common.stepDone : now ? t.learn.common.stepNow : ""}</span>
                </span>
              </li>
            );
          })}
        </ol>
      )}

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_270px]">
        <section ref={cardRef} tabIndex={-1} aria-label={te.exam} className="relative min-h-0 overflow-y-auto rounded-[10px] border bg-pf-white p-5 outline-none lg:px-7 lg:py-[clamp(14px,2.6vh,28px)]" style={{ borderColor: LINE }}>
          <div className="mx-auto max-w-[920px]">{children}</div>
        </section>
        <aside className="hidden min-h-0 flex-col gap-4 lg:flex" aria-label="Sofia">
          <div className="min-h-0 flex-1">
            <TutorBubble line={line} full figure={<SofiaFigur moment={moment} calm={calm} />} />
          </div>
          {controls(true)}
        </aside>
      </div>
      <div className="lg:hidden">
        <TutorBubble line={line} />
      </div>
      <div className="ln-dock sticky bottom-0 z-20 -mx-4 border-t border-[#e6e6e9] bg-[#f4f4f6] px-4 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] lg:hidden">{controls(false)}</div>
    </div>
  );
}
