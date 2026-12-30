"use client";

// En lektion fra Nicholas' lektionsskabelon (Marco 2026-12-09) i lektionsflowets godkendte opbygning: brødkrummer øverst,
// trinbaren, trinnet i midten med Sofia til højre og en fast bund med Tilbage og én primær knap. Trinene følger
// lektionens egne blokke (Lær = SE, Prøv = PRØV, i lektionens rækkefølge), derefter Quiz og Gennemført.
// Prøv: egen opgave eller eksempel, et svarfelt, kriterierne, hint 1–2, og efter to forsøg hint 3 (løsningen).
// Vælg den bedste og sortér tjekkes mod facit i koden. Fri opgave tjekker brugeren selv mod kriterierne, indtil Sofias
// bedømmelse er bygget: alle skal-kriterier, og ved fire kriterier må ét af de øvrige mangle.
// Ny opbygning (15. december 2026): Hjælp styrer hints (Vist: fra start, Støttet: efter 2 forsøg, Selv: ingen), og
// KLIK SELV er en tjekliste, man gør i sit eget værktøj (Marco 2026-12-14: ingen sandkasse til klik selv).
// Marco 2026-12-15: lessons with a click simulation (klik/index.ts) show it instead of the checklist: the same screens
// as the video, then "Åbn i din egen …" with the lesson's tips. Lessons without one keep the checklist.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CaretRightIcon, CheckIcon, LightbulbIcon, XIcon } from "@phosphor-icons/react";
import { useCalm } from "@/components/platform/gamification/store";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format, type Messages } from "@/lib/i18n/client";
import { SofiaFigur, type SofiaMoment } from "@/components/platform/lektionsflow/SofiaFigur";
import { TutorBubble } from "@/components/platform/lektionsflow/parts";
import type { LektionView, ViewProev } from "@/server/kurser/lektion";
import type { KlikBlock } from "@/lib/schemas/kurser";
import { choiceSlug, stepKey } from "@/lib/kurser-valg";
import { sortAllPlaced, sortRightCount, type Sort, type SortPicks } from "@/lib/kurser-sorter";
import { gradeAnswer, saveChoice, saveKlikResult } from "@/app/(learner)/forloeb/kurser-actions";
import { markerGennemfoert } from "./kursus-fremdrift";
import { klikLesson } from "./klik";
import { localizeLesson } from "./klik/localize";
import { KlikSelv, type KlikResult } from "./klik/KlikSelv";

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const LINE = "var(--pf-ebe4e0)";
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

type Step = { kind: "learn" | "try"; is: number[]; label: string } | { kind: "quiz"; label: string } | { kind: "done"; label: string };
/** "videre": a Selv exercise the learner left after two tries, without hints or a solution. */
type Outcome = "selv" | "hint" | "loesning" | "videre";
type Grade = { feedback: string; criteria: { id: string; met: boolean; note: string }[] };
type ProevState = { variant: "own" | "example"; text: string; pick: string | null; sort: SortPicks; checked: boolean; attempts: number; hints: number; ticks: string[]; outcome: Outcome | null; wrong: boolean; grade: Grade | null; grading: boolean; notice: string };
const freshProev = (variant: "own" | "example" = "own"): ProevState => ({ variant, text: "", pick: null, sort: {}, checked: false, attempts: 0, hints: 0, ticks: [], outcome: null, wrong: false, grade: null, grading: false, notice: "" });
/** KLIK SELV: which steps are done, and the answer picked in a step with choices (step index → answer). */
type KlikState = { done: number[]; picked: Record<number, string>; open: number[] };
const freshKlik = (): KlikState => ({ done: [], picked: {}, open: [] });
/** Hints may be shown now: Vist from the start, Støttet after two failed attempts, Selv never. */
const hintsAllowed = (help: ViewProev["help"], attempts: number) => help === "vist" || (help === "stoettet" && attempts >= 2);
/** The exercise type and KLIK SELV answers arrive as Danish keywords in both languages; shown in the learner's language. */
const typeLabel = (t: Messages, type: string) => (t.learn.lesson.types as Record<string, string>)[type] ?? type;
export const choiceLabel = (t: Messages, choice: string) => (t.learn.lesson.choices as Record<string, string>)[choice] ?? choice;

// ── Tekst: afsnit, punktlister og **fed** ──────────────────────────────────────────────────────────────────────
function Inline({ s }: { s: string }) {
  // **bold** and *italic* (foreign terms, fx *machine learning*).
  return <>{s.split(/(\*\*[^*]+\*\*|\*[^*\s](?:[^*]*[^*\s])?\*)/g).map((p, i) => (p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b> : /^\*[^*]+\*$/.test(p) ? <i key={i}>{p.slice(1, -1)}</i> : <span key={i}>{p}</span>))}</>;
}
function Rich({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((b) => b.split("\n").filter((l) => l.trim()));
  return (
    <div className="flex flex-col gap-[clamp(6px,1.2vh,12px)] text-[clamp(14px,1.85vh,15.5px)] leading-[1.55] text-heading/90">
      {blocks.map((lines, i) =>
        lines.length > 1 && lines.every((l) => l.trim().startsWith("|")) ? (
          <Table key={i} lines={lines} />
        ) : lines.every((l) => /^\s*[-*] /.test(l)) ? (
          <ul key={i} className="flex flex-col gap-[clamp(2px,0.6vh,6px)] pl-1">
            {lines.map((l, j) => (
              <li key={j} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ background: "#141416", opacity: 0.55 }} />
                <span>
                  <Inline s={l.replace(/^\s*[-*] /, "")} />
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <Inline s={lines.join(" ")} />
          </p>
        ),
      )}
    </div>
  );
}

/** A Markdown table: first row is the header, the |---| row is skipped. */
function Table({ lines }: { lines: string[] }) {
  const rows = lines
    .filter((l) => !/^\s*\|[\s:|-]+\|\s*$/.test(l))
    .map((l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
  const [head, ...body] = rows;
  return (
    <div className="max-lg:-mx-1 max-lg:overflow-x-auto max-lg:px-1">
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="border-b border-heading/15">
          {head.map((c, j) => (
            <th key={j} className="py-[clamp(1px,0.35vh,4px)] pr-4 font-semibold">
              <Inline s={c} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {body.map((r, k) => (
          <tr key={k} className="border-b border-heading/10 last:border-0">
            {r.map((c, j) => (
              <td key={j} className={`py-[clamp(1px,0.35vh,4px)] pr-4 align-top ${j === 0 ? "font-semibold whitespace-nowrap" : ""}`}>
                <Inline s={c} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  return <span className="block text-[12px] font-bold tracking-[0.06em] text-heading/55 uppercase">{children}</span>;
}

/** Kan øvelsen godkendes ud fra de krydsede kriterier? Skal-kriterier altid; ved fire må ét af de øvrige mangle. */
function passes(criteria: ViewProev["criteria"], ticks: string[]) {
  if (criteria.some((c) => c.must && !ticks.includes(c.id))) return false;
  const missing = criteria.filter((c) => !c.must && !ticks.includes(c.id)).length;
  return criteria.length >= 4 ? missing <= 1 : missing === 0;
}

/** `startText`: the learner chose "Læs" in onboarding or Indstillinger, so the lesson opens on the text (FEJLLISTE 16);
 *  otherwise on the video (Marco 2026-12-12). */
export function LektionNy({ v, startText = false }: { v: LektionView; startText?: boolean }) {
  const calm = useCalm();
  const t = useT();
  const tl = t.learn.lesson;
  const steps = useMemo<Step[]>(() => {
    // Every lesson has the same four steps (Marco 2026-12-11): Lær (all reading), Prøv (the tasks, one after the other), Quiz, Gennemført.
    const of = (...k: ("se" | "proev" | "klik")[]) => v.blocks.flatMap((b, i) => (k.includes(b.kind) ? [i] : []));
    const list: Step[] = [];
    if (of("se").length || v.video) list.push({ kind: "learn", is: of("se"), label: tl.steps.learn });
    // KLIK SELV and the exercises, in the lesson's own order.
    if (of("proev", "klik").length) list.push({ kind: "try", is: of("proev", "klik"), label: tl.steps.try });
    if (v.quiz.length) list.push({ kind: "quiz", label: tl.steps.quiz });
    list.push({ kind: "done", label: tl.steps.done });
    return list;
  }, [v, tl]);
  // Resume on the step level (FEJLLISTE 23, docs/01 § 6): with saved progress in Prøv (the click simulation or KLIK
  // SELV answers) the lesson opens on Prøv instead of Lær.
  const [at, setAt] = useState(() => {
    const tryAt = steps.findIndex((s) => s.kind === "try");
    return tryAt > 0 && (v.klikResult || Object.keys(v.choices).length > 0) ? tryAt : 0;
  });
  const [learnMode, setLearnMode] = useState<"video" | "text">(startText ? "text" : "video");
  const [proev, setProev] = useState<Record<number, ProevState>>({});
  // Answers saved earlier (fx the abonnement) count as done steps when the lesson opens again.
  const [klik, setKlik] = useState<Record<number, KlikState>>(() => {
    const init: Record<number, KlikState> = {};
    v.blocks.forEach((b, bi) => {
      if (b.kind !== "klik") return;
      const picked: Record<number, string> = {};
      b.steps.forEach((st, si) => {
        const saved = v.choices[stepKey(bi, si)];
        const hit = st.choices?.find((c) => choiceSlug(c) === saved);
        if (hit) picked[si] = hit;
      });
      const keys = Object.keys(picked).map(Number);
      if (keys.length) init[bi] = { done: keys, picked, open: [] };
    });
    return init;
  });
  const [quiz, setQuiz] = useState<{ pick: (number | null)[]; checked: boolean[] }>(() => ({ pick: v.quiz.map(() => null), checked: v.quiz.map(() => false) }));
  const [nudge, setNudge] = useState(0);
  // The click simulation replaces the lesson's first KLIK SELV block.
  const locale = useLocale();
  const sim = useMemo(() => {
    const l = klikLesson(v.id);
    return l ? localizeLesson(l, locale) : l;
  }, [v.id, locale]);
  const simBlock = sim ? v.blocks.findIndex((b) => b.kind === "klik") : -1;
  const [simResult, setSimResult] = useState<KlikResult | null>(() => v.klikResult);
  const [simRun, setSimRun] = useState(0);
  const [simLine, setSimLine] = useState("");
  // How far the click simulation is (0–1), for the time left (FEJLLISTE 29).
  const [simFrac, setSimFrac] = useState(0);
  const onSimProgress = useCallback((done: number, total: number) => setSimFrac(total ? done / total : 0), []);
  const card = useRef<HTMLElement>(null);
  const [sub, setSub] = useState(0);
  const step = steps[at]!;
  const watching = step.kind === "learn" && !!v.video && learnMode === "video";
  // The block on screen: the current task in Prøv, the first text in Lær.
  const bi = step.kind === "try" ? step.is[sub]! : step.kind === "learn" ? step.is[0]! : -1;
  const moreTasks = step.kind === "try" && sub < step.is.length - 1;
  const simHere = step.kind === "try" && bi === simBlock && simBlock >= 0;
  /** The simulation is running: the card has no scroll and the app screen takes the space that is left. */
  const simRunning = simHere && !simResult;

  useEffect(() => {
    card.current?.scrollTo({ top: 0 });
    // Phones scroll the page, not the card: a new step starts at its top.
    if (window.matchMedia("(max-width: 1023.98px)").matches) window.scrollTo({ top: 0 });
    card.current?.focus({ preventScroll: true });
    if (step.kind === "done") markerGennemfoert(v.id);
  }, [at, sub, step.kind, v.id]);

  // The task starts on the learner's role variant when they have one (stilling from the onboarding), else their own task.
  const startVariant = (i: number) => { const b = v.blocks[i]; return b?.kind === "proev" ? b.tasks.start : "own"; };
  const ps = (i: number) => proev[i] ?? freshProev(startVariant(i));
  const setPs = (i: number, patch: Partial<ProevState>) => setProev((p) => ({ ...p, [i]: { ...(p[i] ?? freshProev(startVariant(i))), ...patch } }));
  const ks = (i: number) => klik[i] ?? freshKlik();
  const setKs = (i: number, patch: Partial<KlikState>) => setKlik((k) => ({ ...k, [i]: { ...(k[i] ?? freshKlik()), ...patch } }));
  const klikDone = (b: KlikBlock, s: KlikState) => b.steps.every((_, i) => s.done.includes(i));

  // Hvad Sofia siger, og hvornår hun bevæger sig.
  const line = (() => {
    if (step.kind === "done") return v.outro || tl.sofia.done;
    if (step.kind === "quiz") return tl.sofia.quiz;
    if (step.kind === "learn") return at === 0 && v.intro ? v.intro : watching ? tl.sofia.watch : tl.sofia.read;
    const b = v.blocks[bi]!;
    if (b.kind === "se") return "";
    if (b.kind === "klik" && bi === simBlock) return simLine || b.intro;
    if (b.kind === "klik") {
      if (klikDone(b, ks(bi))) return b.outro || tl.sofia.klikAllDone;
      return at === 0 && sub === 0 && v.intro ? v.intro : b.intro || format(tl.sofia.klikDo, { tool: v.tool.name });
    }
    const s = ps(bi);
    if (s.grading) return tl.sofia.grading;
    if (s.grade) return s.grade.feedback;
    if (at === 0 && sub === 0) return v.intro;
    if (s.outcome) return s.outcome === "selv" ? tl.sofia.outcomeSelf : s.outcome === "videre" ? tl.sofia.outcomeOn : tl.sofia.outcomeShown;
    const hint = hintsAllowed(b.help, s.attempts) ? b.hints[Math.min(s.hints, 1)] : "";
    if (s.wrong) return hint ? format(tl.sofia.notQuiteHint, { hint }) : tl.sofia.notQuite;
    return tl.sofia.yourTurn;
  })();
  const moment: { kind: SofiaMoment; key: string | number } | null = step.kind === "done" ? { kind: "celebrate", key: "done" } : at === 0 ? { kind: "wave", key: "open" } : { kind: "talk", key: line };

  // Kan man gå videre, og hvorfor ikke?
  const blocked = (() => {
    if (step.kind === "try") {
      const b = v.blocks[bi]!;
      if (b.kind === "proev" && !ps(bi).outcome) return b.sort ? tl.blocked.sortCheck : b.options.length ? tl.blocked.pickCheck : tl.blocked.writeCheck;
      if (b.kind === "klik" && bi === simBlock) {
        if (!simResult) return tl.blocked.finishExercise;
        if (b.steps.some((st, i) => st.choices && !ks(bi).picked[i])) return tl.blocked.pickAnswer;
      } else if (b.kind === "klik" && !klikDone(b, ks(bi))) return tl.blocked.tickAll;
    }
    if (step.kind === "quiz" && v.quiz.some((q, i) => !quiz.checked[i] || quiz.pick[i] !== q.correctIndex)) return tl.blocked.quizAll;
    return "";
  })();
  // Time left moves within Prøv too: by task, and by step inside the click simulation (FEJLLISTE 29).
  const within = step.kind === "try" ? (sub + (simHere ? (simResult ? 1 : simFrac) : 0)) / Math.max(1, step.is.length) : 0;
  const left = Math.max(1, Math.round(v.lesson.minutes * (1 - (at + within) / Math.max(1, steps.length - 1))));
  const go = (d: number) => {
    // Inside Prøv, Fortsæt and Tilbage move between its tasks before leaving the step.
    if (step.kind === "try" && sub + d >= 0 && sub + d < step.is.length) return setSub(sub + d);
    const to = Math.min(steps.length - 1, Math.max(0, at + d));
    const target = steps[to]!;
    setSub(d < 0 && target.kind === "try" ? target.is.length - 1 : 0);
    setAt(to);
  };

  // Tilbage, time left and Fortsæt (Marco 2026-12-11): stacked under Sofia on desktop, one row at the bottom on phones.
  const backBtn = (
        <>{at > 0 && step.kind !== "done" ? (
          <button type="button" onClick={() => go(-1)} className="inline-flex h-10 max-lg:h-11 items-center gap-2 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">
            <ArrowLeftIcon size={15} weight="bold" aria-hidden />
            {t.learn.common.back}
          </button>
        ) : (
          <Link href={v.course.href} className="inline-flex h-10 max-lg:h-11 min-w-0 items-center gap-2 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">
            <ArrowLeftIcon size={15} weight="bold" aria-hidden className="shrink-0" />
            {/* One line: longer English course names ("Understand AI") are cut with … instead of wrapping. */}
            <span className="truncate">{v.course.title}</span>
          </Link>
        )}</>
  );
  const nextBtn = (
        <>{step.kind === "done" ? (
          <Link href={v.next?.href ?? v.course.href} className="inline-flex h-10 max-lg:h-11 items-center gap-2 whitespace-nowrap rounded-[8px] px-5 text-[13.5px] font-semibold text-pf-white hover:brightness-105" style={{ background: ORANGE }}>
            {v.next ? (v.next.href.includes("/eksamen/") ? t.learn.common.toExam : t.learn.common.nextLesson) : t.learn.common.toCourse}
            <ArrowRightIcon size={15} weight="bold" aria-hidden />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => (blocked ? setNudge((n) => n + 1) : go(1))}
            aria-disabled={blocked ? true : undefined}
            aria-describedby={blocked ? "ln-reason" : undefined}
            className={`inline-flex h-10 max-lg:h-11 items-center gap-2 whitespace-nowrap rounded-[8px] px-5 text-[13.5px] font-semibold text-pf-white ${blocked ? "opacity-50" : "hover:brightness-105"}`}
            style={{ background: ORANGE }}
          >
            {moreTasks ? tl.nextTask : steps[at + 1]?.kind === "done" ? tl.finish : t.learn.common.continue}
            <ArrowRightIcon size={15} weight="bold" aria-hidden />
          </button>
        )}</>
  );
  const statusLine = (stacked: boolean) => (
        <div className={stacked ? "text-center text-[13.5px]" : "min-w-0 flex-1 text-center text-[13.5px]"}>
          <p id={stacked ? "ln-reason" : undefined} role="status" key={nudge} className={`font-semibold ${blocked && nudge ? "text-heading" : "text-heading/70"} ${nudge && !calm ? "gm-hop" : ""}`}>
            {step.kind === "done" ? tl.wellDone : blocked && nudge ? blocked : format(tl.minutesLeft, { n: left })}
          </p>
        </div>
  );
  const controls = (stacked: boolean) =>
    stacked ? (
      <div className="flex shrink-0 flex-col gap-2.5">
        {statusLine(true)}
        <div className="grid grid-cols-2 gap-2 [&>*]:justify-center">{backBtn}{nextBtn}</div>
      </div>
    ) : (
      <div className="flex shrink-0 items-center gap-3 max-lg:gap-2 max-lg:[&>a]:max-w-[38%]">{backBtn}{statusLine(false)}{nextBtn}</div>
    );

  return (
    <div className="flex flex-col gap-3 text-heading pt-2 lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <nav aria-label={t.learn.common.breadcrumbs} data-tour="lektion-sti" className="min-w-0 flex-1">
          <ol className="flex min-w-0 items-center gap-2 text-[14px] font-medium">
            <li className="truncate">
              <Link href={v.course.href} className="hover:underline">{v.course.title}</Link>
            </li>
            <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/55" /></li>
            <li className="truncate">
              <Link href={`${v.course.href}#modul-${v.module.nr}`} className="hover:underline">{format(tl.crumbModule, { nr: v.module.nr, title: v.module.title })}</Link>
            </li>
            <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/55" /></li>
            <li aria-current="page" className="shrink-0 font-semibold">{format(tl.crumbLesson, { nr: v.lesson.nr })}</li>
          </ol>
        </nav>
      </div>

      <ol aria-label={tl.stepsAria} data-tour="lektion-trin" className="grid shrink-0 gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => {
          const done = i < at, now = i === at;
          return (
            <li key={i} data-tour={`lektion-trin-${s.kind}`} aria-current={now ? "step" : undefined} className="min-w-0">
              <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-[#ececef]">
                <span className="block h-full rounded-full" style={{ width: done || now ? "100%" : "0%", background: now ? BAR : done ? "#141416" : undefined, opacity: done ? 0.75 : 1 }} />
              </span>
              <span className={`mt-1.5 flex items-center gap-1 truncate text-[12.5px] ${now ? "font-bold text-heading" : done ? "font-medium text-heading/75" : "text-heading/60"}`}>
                {done && <CheckIcon size={12} weight="bold" aria-hidden />}
                {/* Phones: no number, so "Gennemført" fits at 375 px (mobile pass 2026-12-16). */}
                <span className="max-lg:sr-only">{i + 1}. </span>{s.label}
                <span className="sr-only">{done ? t.learn.common.stepDone : now ? t.learn.common.stepNow : ""}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_270px]">
        <section ref={card} tabIndex={-1} aria-label={format(tl.stepAria, { n: at + 1, total: steps.length, label: step.label })} className={`relative min-h-0 outline-none ${watching || simRunning ? "overflow-hidden" : "overflow-y-auto"} ${step.kind === "learn" ? "pt-9 pb-1 lg:pr-4" : `rounded-[10px] border bg-pf-white p-5 lg:px-7 lg:py-[clamp(14px,2.6vh,28px)] ${simRunning ? "max-lg:p-2.5" : ""}`}`} style={step.kind === "learn" ? undefined : { borderColor: LINE }}>
          {/* Lær has no card (Marco 2026-12-11): the text sits straight on the grey page. */}
          <div className={`${simRunning ? "h-full" : "max-w-[920px]"} ${watching || simRunning ? "flex h-full flex-col" : step.kind === "learn" ? "flex min-h-full flex-col" : "mx-auto"}`}>
            {at === 0 && (
              <div data-tour="lektion-titel" className="mb-[clamp(10px,2vh,20px)]">
                <div className="flex items-start justify-between gap-4">
                  <h1 className="text-[clamp(22px,3vh,28px)] leading-tight font-semibold tracking-[-0.02em]">{v.lesson.title}</h1>
                  {/* Se video / Læs sits top right so the video starts high and nothing scrolls (Marco 2026-12-12). */}
                  {v.video && step.kind === "learn" && step.is.length > 0 && <LearnToggle mode={learnMode} set={setLearnMode} />}
                </div>
                {v.lesson.plan && <p className="mt-1.5 text-[14px] leading-snug text-heading/65">{v.lesson.plan}</p>}
              </div>
            )}
            {step.kind === "learn" && (
              <div className="flex min-h-0 flex-1 flex-col gap-[clamp(14px,2.4vh,24px)]">
                <Laer video={v.video} title={v.lesson.title} mode={learnMode} inDanish={v.videoInDanish ?? false}>
                  {step.is.map((i) => {
                    const b = v.blocks[i]!;
                    return b.kind === "se" ? <Se key={i} b={b} /> : null;
                  })}
                </Laer>
                {/* The lesson goal sits at the bottom of Lær on one line (Marco 2026-12-11). */}
                {v.lesson.goal && <GoalLine text={v.lesson.goal} />}
              </div>
            )}
            {step.kind === "try" && (() => {
              const b = v.blocks[bi]!;
              const licence = sub === 0 && v.noLicence && v.noLicence.licence !== "med" ? <UdenLicens text={v.noLicence.text} known={v.noLicence.licence !== null} /> : null;
              if (b.kind === "klik" && sim && bi === simBlock) {
                const save = (si: number, answer: string) => void saveChoice({ slug: v.course.slug, key: v.lesson.nr.replace(".", "-"), block: bi, step: si, answer });
                return (
                  <div key={bi} className={simRunning ? "flex min-h-0 flex-1 flex-col gap-3" : "flex flex-col gap-5"}>
                    {!simRunning && licence}
                    <KlikSelv
                      key={simRun}
                      lesson={sim}
                      help={b.help}
                      toolName={v.tool.name}
                      result={simResult}
                      onLine={setSimLine}
                      onProgress={onSimProgress}
                      line={line}
                      onRestart={() => {
                        setSimResult(null);
                        setSimRun((n) => n + 1);
                      }}
                      onFinish={(r) => {
                        setSimResult(r);
                        void saveKlikResult({ slug: v.course.slug, key: v.lesson.nr.replace(".", "-"), ...r });
                      }}
                      extra={<Valg b={b} s={ks(bi)} set={(p) => setKs(bi, p)} save={save} />}
                    />
                  </div>
                );
              }
              if (b.kind === "klik")
                return (
                  <div key={bi} className="flex flex-col gap-5">
                    {licence}
                    <Klik
                      b={b}
                      nr={step.is.length > 1 ? format(tl.taskOf, { n: sub + 1, total: step.is.length }) : ""}
                      tool={v.tool}
                      s={ks(bi)}
                      set={(p) => setKs(bi, p)}
                      save={(si, answer) => void saveChoice({ slug: v.course.slug, key: v.lesson.nr.replace(".", "-"), block: bi, step: si, answer })}
                    />
                  </div>
                );
              return b.kind === "se" ? null : <div key={bi} className="flex flex-col gap-5">{licence}<Proev key={bi} b={b} nr={step.is.length > 1 ? format(tl.taskOf, { n: sub + 1, total: step.is.length }) : ""} s={ps(bi)} set={(p) => setPs(bi, p)} tool={v.tool} grade={(variant, answer) => gradeAnswer({ slug: v.course.slug, key: v.lesson.nr.replace(".", "-"), block: bi, variant, answer })} /></div>;
            })()}
            {step.kind === "quiz" && <Quiz v={v} state={quiz} setState={setQuiz} />}
            {step.kind === "done" && <Done v={v} proev={proev} />}
          </div>
        </section>
        <aside className="hidden min-h-0 flex-col gap-4 lg:flex" aria-label="Sofia">
          <div className="min-h-0 flex-1"><TutorBubble line={line} full figure={<SofiaFigur moment={moment} calm={calm} />} /></div>
          {controls(true)}
        </aside>
      </div>
      {/* Phones: during the click simulation Sofia speaks inside the app screen (KlikSelv). */}
      {!simRunning && (
        <div className="lg:hidden">
          <TutorBubble line={line} />
        </div>
      )}

      {/* Phones: the controls at the bottom; on desktop they sit under Sofia. */}
      <div className="ln-dock sticky bottom-0 z-20 -mx-4 border-t border-[#e6e6e9] bg-[#f4f4f6] px-4 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] lg:hidden">{controls(false)}</div>
    </div>
  );
}

/** One line that is always whole: the font shrinks until the text fits the width (13.5px at most, 9px at least). */
function GoalLine({ text }: { text: string }) {
  const el = useRef<HTMLParagraphElement>(null);
  const [size, setSize] = useState(13.5);
  useEffect(() => {
    const p = el.current;
    if (!p) return;
    const fit = () => {
      // The width the text needs at 13.5px, measured on a hidden copy.
      const probe = document.createElement("span");
      probe.textContent = text;
      probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font-size:13.5px";
      p.appendChild(probe);
      const need = probe.offsetWidth;
      probe.remove();
      const ratio = p.clientWidth / Math.max(1, need);
      setSize(ratio < 1 ? Math.max(9, Math.floor(13.5 * ratio * 0.98 * 10) / 10) : 13.5);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(p);
    return () => ro.disconnect();
  }, [text]);
  return (
    <p ref={el} title={text} className="mt-auto truncate pt-[clamp(8px,2vh,20px)] text-heading/70 max-lg:!overflow-visible max-lg:!text-[14px] max-lg:!whitespace-normal" style={{ fontSize: size }}>
      {text}
    </p>
  );
}

// ── Lær (SE) ────────────────────────────────────────────────────────────────────────────────────────────────
// Lessons with an explainer video let the user choose "Se video" or "Læs"; the video is the default (Marco 2026-12-12).
function LearnToggle({ mode, set }: { mode: "video" | "text"; set: (m: "video" | "text") => void }) {
  const tl = useT().learn.lesson;
  return (
    <div role="tablist" aria-label={tl.learnAria} className="inline-flex shrink-0 gap-1 rounded-[8px] bg-[#141416]/[0.06] p-1">
      {(["video", "text"] as const).map((m) => (
        <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => set(m)} className={`h-8 max-lg:h-10 rounded-[6px] px-3.5 text-[13.5px] max-lg:text-[14px] font-semibold transition ${mode === m ? "bg-pf-white text-heading shadow-sm" : "text-heading/60 hover:text-heading"}`}>
          {m === "video" ? tl.watchVideo : tl.readText}
        </button>
      ))}
    </div>
  );
}

function Laer({ video, title, mode, inDanish, children }: { video: string | null; title: string; mode: "video" | "text"; inDanish: boolean; children: ReactNode }) {
  const tl = useT().learn.lesson;
  if (!video || mode === "text") return <>{children}</>;
  // The video takes exactly the height that is left, so the Lær step never scrolls (Marco 2026-12-12).
  return (
    <div className={inDanish ? "flex min-h-0 flex-1 flex-col items-start gap-1.5" : "min-h-0 flex-1"}>
      <video key={video} src={video} controls playsInline preload="metadata" aria-label={format(tl.videoAria, { title })} className={`aspect-video ${inDanish ? "min-h-0 flex-1" : "h-full"} max-h-[506px] w-auto max-w-full rounded-[10px] bg-black`} />
      {/* English learners: the explainer videos are recorded in Danish (one muted line, only when the flag is set). */}
      {inDanish && <p className="shrink-0 text-[12.5px] text-heading/55">{tl.videoInDanish}</p>}
    </div>
  );
}

function Se({ b }: { b: Extract<LektionView["blocks"][number], { kind: "se" }> }) {
  return (
    <div className="flex flex-col gap-5">
      {/* The video manuscript is never shown to learners (Marco 2026-12-14): without a video, the lesson text is Lær. */}
      {b.text ? <Rich text={b.text} /> : null}
    </div>
  );
}

/** "sortér": one row per example with a button for each group. After the check every row shows its right group. */
function SortRows({ sort, picks, done, pick }: { sort: Sort; picks: SortPicks; done: boolean; pick: (item: number, group: number) => void }) {
  return (
    <ol className="flex flex-col gap-2">
      {sort.items.map((it, i) => (
        <li key={i} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-[10px] border-[1.5px] border-line px-4 py-3">
          <span className="min-w-[200px] flex-1 text-[15px] leading-snug">{i + 1}. {it.text}</span>
          <span role="group" aria-label={it.text} className="flex shrink-0 gap-1.5">
            {sort.groups.map((g, gi) => {
              const on = done ? it.group === gi : picks[i] === gi;
              return (
                <button key={g} type="button" aria-pressed={on} disabled={done} onClick={() => pick(i, gi)} className={`inline-flex h-9 max-lg:h-11 items-center gap-1.5 rounded-[8px] border px-3 text-[13px] font-semibold transition ${on ? (done ? "border-success bg-success-soft" : "border-heading bg-heading text-pf-white") : "border-line bg-pf-white text-heading/75 hover:border-heading/30"}`}>
                  {on && <CheckIcon size={12} weight="bold" aria-hidden />}
                  {g}
                </button>
              );
            })}
          </span>
        </li>
      ))}
    </ol>
  );
}

// ── Prøv (PRØV) ─────────────────────────────────────────────────────────────────────────────────────────────
function Proev({ b, nr, s, set, tool, grade }: { b: ViewProev; nr: string; s: ProevState; set: (p: Partial<ProevState>) => void; tool: { name: string; url: string }; grade: (variant: "own" | "example", answer: string) => ReturnType<typeof gradeAnswer> }) {
  const choose = b.options.length > 0 && b.answer !== null;
  const task = s.variant === "own" ? b.tasks.own : b.tasks.example;
  const criteria = b.criteria.filter((c) => !(c.onlyOwn && s.variant === "example"));
  const canSolution = s.attempts >= 2 && b.help !== "selv";
  const canHint = hintsAllowed(b.help, s.attempts) && b.hints.slice(0, 2).some(Boolean);
  const freeForm = b.type === "fri opgave" || b.type === "ret prompten";
  const t = useT();
  const tp = t.learn.lesson.proev;

  const sort = b.sort;
  // The follow-up question ("Vælg bagefter et system …") is for reflection: optional and not graded.
  const wantsText = !sort || task.includes("?");

  const check = () => {
    if (sort) {
      if (!sortAllPlaced(sort, s.sort)) return;
      const right = sortRightCount(sort, s.sort) === sort.items.length;
      set(right ? { checked: true, wrong: false, outcome: s.hints ? "hint" : "selv" } : { checked: true, wrong: true, attempts: s.attempts + 1, hints: Math.min(2, s.hints + 1) });
      return;
    }
    if (choose) {
      if (!s.pick) return;
      const right = s.pick === b.answer;
      set(right ? { checked: true, wrong: false, outcome: s.hints ? "hint" : "selv" } : { checked: true, wrong: true, attempts: s.attempts + 1, hints: Math.min(2, s.hints + 1) });
      return;
    }
    if (!s.checked) {
      // Sofia bedømmer svaret. Kan hun ikke svare, tjekker eleven selv mod kriterierne (som før).
      set({ grading: true, notice: "", grade: null });
      void grade(s.variant, s.text.trim()).then((r) => {
        if (r.ok) {
          set({ grading: false, grade: { feedback: r.feedback, criteria: r.criteria }, ...(r.passed ? { outcome: s.hints ? "hint" : "selv", wrong: false } : { wrong: true, attempts: s.attempts + 1, hints: Math.min(2, s.hints + 1) }) });
        } else if (r.error === "PII") {
          set({ grading: false, notice: tp.pii });
        } else {
          set({ grading: false, checked: true, notice: tp.unavailable });
        }
      });
      return;
    }
    if (passes(criteria, s.ticks)) set({ outcome: s.hints ? "hint" : "selv", wrong: false });
    else set({ wrong: true, attempts: s.attempts + 1, hints: Math.min(2, s.hints + 1) });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Kicker>{tp.kicker} · {typeLabel(t, b.type)}{nr ? ` · ${nr}` : ""}</Kicker>
        {b.tasks.example && (
          <div role="group" aria-label={tp.taskGroup} className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
            {(["own", "example"] as const).map((x) => (
              <button key={x} type="button" aria-pressed={s.variant === x} onClick={() => set({ variant: x, ticks: [] })} disabled={Boolean(s.outcome)} className={`h-6 max-lg:h-10 rounded-[6px] px-2 max-lg:px-3 text-[12px] max-lg:text-[14px] font-semibold transition ${s.variant === x ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}>
                {x === "own" ? tp.own : b.tasks.exampleIsRole ? tp.exampleRole : tp.example}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="text-[16px] leading-relaxed font-medium">{task}</p>
      {b.material && !choose && !sort && (
        <div className="rounded-[10px] border border-[#e6e6e9] bg-[#fafafa] px-4 py-3 text-[14.5px] leading-relaxed text-heading/85">
          <span className="mb-1 block text-[12px] font-semibold text-heading/55">{tp.material}</span>
          <Rich text={b.material} />
        </div>
      )}

      {choose && (
        <fieldset className="flex flex-col gap-2" disabled={Boolean(s.outcome)}>
          <legend className="sr-only">{tp.pickBest}</legend>
          {b.options.map((o) => {
            const on = s.pick === o.letter;
            const right = s.outcome && o.letter === b.answer;
            return (
              <label key={o.letter} className={`flex cursor-pointer items-start gap-3 rounded-[10px] border-[1.5px] px-4 py-3 transition has-focus-visible:ring-2 has-focus-visible:ring-[#141416]/20 ${right ? "border-[#2f9b67] bg-[#eef8f2]" : on ? "border-[#141416]/35 bg-[#f4f4f6]" : "border-[#e6e6e9] hover:border-[#141416]/25"}`}>
                <input type="radio" name="vaelg" className="sr-only" checked={on} onChange={() => set({ pick: o.letter, wrong: false })} />
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-bold ${on || right ? "text-white" : "bg-[#f4f4f6] text-heading/70"}`} style={right ? { background: "#2f9b67" } : on ? { background: "#6b6b73" } : undefined}>{o.letter}</span>
                <span className="pt-0.5 text-[15px] leading-snug">{o.text}</span>
              </label>
            );
          })}
        </fieldset>
      )}

      {sort && (
        <>
          <SortRows sort={sort} picks={s.sort} done={Boolean(s.outcome)} pick={(i, g) => set({ sort: { ...s.sort, [i]: g }, checked: false, wrong: false })} />
          {s.checked && s.wrong && !s.outcome && (
            <p role="status" className="rounded-[10px] bg-heading/5 px-4 py-3 text-[14px] leading-relaxed text-heading">{format(tp.sortCount, { n: sortRightCount(sort, s.sort), total: sort.items.length })}</p>
          )}
        </>
      )}

      {wantsText && <label className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold text-heading/75">{sort ? tp.sortAnswer : choose ? tp.reason : tp.answer}</span>
        <textarea value={s.text} onChange={(e) => set({ text: e.target.value })} rows={choose || sort ? 2 : 4} readOnly={Boolean(s.outcome)} placeholder={sort ? tp.sortPlaceholder : choose ? tp.reasonPlaceholder : tp.answerPlaceholder} className="w-full resize-y rounded-[10px] border border-[#e6e6e9] bg-pf-white px-3.5 py-3 text-[15px] leading-relaxed outline-none focus:border-[#141416]/35 focus:ring-2 focus:ring-[#141416]/10" />
      </label>}
      {freeForm && !s.outcome && (
        // No Øvemiljø any more (Marco 14/12): learners try the task in their own AI tool, in a new tab.
        <a href={tool.url} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-1.5 text-[13.5px] font-semibold text-heading/75 underline-offset-2 hover:text-heading hover:underline">
          {format(tp.tryInTool, { tool: tool.name })} <ArrowUpRightIcon size={13} weight="bold" />
        </a>
      )}

      {s.notice && <p role="status" className="rounded-[10px] bg-[#f4f4f6] px-4 py-3 text-[14px] leading-relaxed text-heading">{s.notice}</p>}
      {!choose && s.grade && (
        <div role="status" className="rounded-[10px] border border-[#e6e6e9] p-4">
          {/* Sofia's sentence is in her speech bubble only (Marco 2026-12-09); here the criteria. */}
          <ul className="flex flex-col gap-2">
            {s.grade.criteria.map((g) => {
              const c = criteria.find((x) => x.id === g.id);
              return (
                <li key={g.id} className="flex items-start gap-3 text-[14px] leading-snug">
                  <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${g.met ? "text-white" : "border-2 border-[#d4d4d8]"}`} style={g.met ? { background: "#2f9b67" } : undefined}>{g.met && <CheckIcon size={12} weight="bold" />}</span>
                  <span>
                    <span className="font-semibold">{c?.text ?? g.id}</span>
                    <span className="sr-only">{g.met ? t.learn.common.met : t.learn.common.missing}</span>
                    {g.note && <span className="block text-heading/65">{g.note}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {!choose && !sort && s.checked && (
        <fieldset className="rounded-[10px] border border-[#e6e6e9] p-4" disabled={Boolean(s.outcome)}>
          <legend className="px-1 text-[13px] font-semibold">{tp.checkLegend}</legend>
          <ul className="mt-1 flex flex-col gap-2">
            {criteria.map((c) => {
              const on = s.ticks.includes(c.id);
              return (
                <li key={c.id}>
                  <label className="flex cursor-pointer items-start gap-3 text-[14.5px] leading-snug">
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => set({ ticks: on ? s.ticks.filter((x) => x !== c.id) : [...s.ticks, c.id], wrong: false })} />
                    <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-[6px] border-2 ${on ? "border-transparent text-white" : "border-[#d4d4d8]"}`} style={on ? { background: BAR } : undefined}>{on && <CheckIcon size={12} weight="bold" />}</span>
                    <span>
                      {c.text}
                      {c.must && <span className="ml-1.5 rounded-[4px] bg-[#f4f4f6] px-1.5 py-0.5 text-[11px] font-semibold text-heading/70">{tp.must}</span>}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      )}

      {!s.outcome && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={check} disabled={sort ? !sortAllPlaced(sort, s.sort) : choose ? !s.pick : !s.text.trim() || s.grading} className="inline-flex h-10 max-lg:h-11 items-center gap-2 rounded-[8px] bg-[#141416] px-4 text-[13.5px] font-semibold text-white transition hover:bg-[#2a2a2e] disabled:opacity-40">
            {choose || sort ? tp.checkMine : s.checked ? tp.itsThere : s.grading ? tp.sofiaReading : s.grade ? tp.newFeedback : tp.getFeedback}
          </button>
          {canHint && s.hints < 2 && (
            <button type="button" onClick={() => set({ hints: s.hints + 1 })} className="inline-flex h-10 max-lg:h-11 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">
              <LightbulbIcon size={15} /> {tp.hint}
            </button>
          )}
          {canSolution && (
            <button type="button" onClick={() => set({ outcome: "loesning", hints: 3, pick: b.answer ?? s.pick })} className="inline-flex h-10 max-lg:h-11 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">
              {tp.showSolution}
            </button>
          )}
          {/* Selv has no hints and no solution, but never a dead end: after two tries the learner may go on. */}
          {b.help === "selv" && s.attempts >= 2 && (
            <button type="button" onClick={() => set({ outcome: "videre" })} className="inline-flex h-10 max-lg:h-11 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">
              {tp.goOn}
            </button>
          )}
        </div>
      )}

      {s.hints > 0 && (s.outcome === "loesning" || hintsAllowed(b.help, s.attempts)) && (
        <ol className="flex flex-col gap-2">
          {b.hints.slice(0, s.outcome === "loesning" ? 3 : Math.min(2, s.hints)).map((h, i) => h && (
            <li key={i} className="rounded-[10px] bg-[#fff7f0] px-4 py-3 text-[14.5px] leading-relaxed">
              <b className="mr-1.5 text-[12.5px] text-heading">{i === 2 ? tp.solution : format(tp.hintN, { n: i + 1 })}</b>
              {h}
            </li>
          ))}
        </ol>
      )}
      {s.outcome && b.facit && (
        <div className="rounded-[10px] border border-[#cfe9da] bg-[#eef8f2] px-4 py-3 text-[14.5px] leading-relaxed">
          <b className="mr-1.5 text-[12.5px] text-[#2f7a4f]">{tp.facit}</b>
          {b.facit}
        </div>
      )}
    </div>
  );
}

// ── Klik selv ───────────────────────────────────────────────────────────────────────────────────────────────
// Marco 2026-12-14: learners practise in their own tool. Each step: the instruction, a check button and the receipt
// when ticked. A step with choices (fx "Hvilket abonnement har du?") is answered with a button and saved.
/** The part of a receipt that belongs to the picked answer ("Med licens: … Uden licens: …"), or the whole receipt. */
function receiptFor(receipt: string, choices: string[] | null, picked: string | undefined) {
  if (!choices || !picked) return receipt;
  const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = new RegExp(`${esc(picked)}:\\s*(.+?)(?=\\s(?:${choices.map(esc).join("|")}):|$)`).exec(receipt);
  return m ? m[1]!.trim() : receipt;
}

function Klik({ b, nr, tool, s, set, save }: { b: KlikBlock; nr: string; tool: LektionView["tool"]; s: KlikState; set: (p: Partial<KlikState>) => void; save: (step: number, answer: string) => void }) {
  const tick = (i: number) => set({ done: s.done.includes(i) ? s.done.filter((x) => x !== i) : [...s.done, i] });
  const t = useT();
  const tk = t.learn.lesson.klik;
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Kicker>{t.learn.lesson.proev.kicker} · {tk.kicker}{nr ? ` · ${nr}` : ""}</Kicker>
        <a href={tool.url} target="_blank" rel="noreferrer" className="inline-flex h-9 max-lg:h-11 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3.5 text-[13.5px] font-semibold transition hover:border-[#141416]/30">
          {format(tk.open, { tool: tool.name })} <ArrowUpRightIcon size={13} weight="bold" aria-hidden />
          <span className="sr-only">{t.learn.common.newTab}</span>
        </a>
      </div>
      <div>
        <h2 className="text-[18px] leading-snug font-semibold">{format(tk.doItTitle, { tool: tool.name })}</h2>
        <p className="mt-1 text-[14px] leading-relaxed text-heading/65">{tk.doItBody}</p>
      </div>
      <ol className="flex flex-col gap-2.5">
        {b.steps.map((st, i) => {
          const on = s.done.includes(i);
          const picked = s.picked[i];
          const showWhere = s.open.includes(i);
          return (
            <li key={i} className={`rounded-[10px] border px-4 py-3 transition ${on ? "border-[#cfe9da] bg-[#f6fbf8]" : "border-[#e6e6e9] bg-pf-white"}`}>
              <div className="flex items-start gap-3">
                <span aria-hidden className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-bold ${on ? "text-white" : "bg-[#f4f4f6] text-heading/70"}`} style={on ? { background: "#2f9b67" } : undefined}>
                  {on ? <CheckIcon size={12} weight="bold" /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] leading-snug font-medium">{st.instruction}</p>
                  {st.choices ? (
                    <div role="group" aria-label={format(tk.stepPick, { n: i + 1 })} className="mt-2.5 flex flex-wrap gap-2">
                      {st.choices.map((c) => (
                        <button
                          key={c}
                          type="button"
                          aria-pressed={picked === c}
                          onClick={() => {
                            set({ picked: { ...s.picked, [i]: c }, done: s.done.includes(i) ? s.done : [...s.done, i] });
                            save(i, c);
                          }}
                          className={`h-8 max-lg:h-11 rounded-[8px] border px-3 text-[13px] max-lg:text-[14px] font-semibold transition ${picked === c ? "border-[#141416] bg-[#141416] text-white" : "border-[#e6e6e9] bg-pf-white hover:border-[#141416]/30"}`}
                        >
                          {choiceLabel(t, c)}
                        </button>
                      ))}
                    </div>
                  ) : (
                    b.help === "vist" &&
                    st.goal &&
                    !on && (
                      <button type="button" onClick={() => set({ open: showWhere ? s.open.filter((x) => x !== i) : [...s.open, i] })} aria-expanded={showWhere} className="mt-1 text-[13px] max-lg:min-h-11 max-lg:text-[14px] font-semibold text-heading/60 underline-offset-2 hover:text-heading hover:underline">
                        {showWhere ? tk.hide : tk.where}
                      </button>
                    )
                  )}
                  {showWhere && !on && !st.choices && <p className="mt-1 text-[13.5px] text-heading/70">{format(tk.lookFor, { goal: st.goal.replace(/\bKim Lund\b/g, tk.yourName) })}</p>}
                  {on && st.receipt && <p role="status" className="mt-1.5 text-[14px] leading-relaxed text-[#2f7a4f]">{receiptFor(st.receipt, st.choices, picked)}</p>}
                </div>
                {!st.choices && (
                  <button type="button" onClick={() => tick(i)} aria-pressed={on} className={`inline-flex h-8 max-lg:h-11 shrink-0 items-center gap-1.5 rounded-[8px] px-3 text-[13px] max-lg:text-[14px] font-semibold transition ${on ? "border border-[#cfe9da] bg-pf-white text-[#2f7a4f]" : "bg-[#141416] text-white hover:bg-[#2a2a2e]"}`}>
                    {on ? <><CheckIcon size={13} weight="bold" aria-hidden /> {tk.done}</> : tk.didIt}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The answer steps of a KLIK SELV block (fx "Hvilket abonnement har du?") under a click simulation. */
function Valg({ b, s, set, save }: { b: KlikBlock; s: KlikState; set: (p: Partial<KlikState>) => void; save: (step: number, answer: string) => void }) {
  const asks = b.steps.flatMap((st, i) => (st.choices ? [{ st, i, choices: st.choices }] : []));
  const t = useT();
  if (!asks.length) return null;
  return (
    <div className="flex flex-col gap-2.5">
      {asks.map(({ st, i, choices }) => (
        <div key={i} className="rounded-[10px] border border-[#e6e6e9] px-4 py-[clamp(8px,1.5vh,12px)]">
          <p className="text-[15px] leading-snug font-medium">{st.instruction}</p>
          <div role="group" aria-label={t.learn.lesson.klik.pickAnswer} className="mt-2.5 flex flex-wrap gap-2">
            {choices.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={s.picked[i] === c}
                onClick={() => {
                  set({ picked: { ...s.picked, [i]: c }, done: s.done.includes(i) ? s.done : [...s.done, i] });
                  save(i, c);
                }}
                className={`h-8 max-lg:h-11 rounded-[8px] border px-3 text-[13px] max-lg:text-[14px] font-semibold transition ${s.picked[i] === c ? "border-[#141416] bg-[#141416] text-white" : "border-[#e6e6e9] bg-pf-white hover:border-[#141416]/30"}`}
              >
                {choiceLabel(t, c)}
              </button>
            ))}
          </div>
          {s.picked[i] && st.receipt && <p role="status" className="mt-1.5 text-[14px] leading-relaxed text-[#2f7a4f]">{receiptFor(st.receipt, choices, s.picked[i])}</p>}
        </div>
      ))}
    </div>
  );
}

/** Copilot lessons that need the licence: what to do without it. Hidden when the learner said "Med licens" in 1.2. */
function UdenLicens({ text, known }: { text: string; known: boolean }) {
  const tl = useT().learn.lesson;
  return (
    <div className="rounded-[10px] border border-[#e6e6e9] bg-[#fafafa] px-4 py-3 text-[14.5px] leading-relaxed">
      <span className="mb-1 block text-[12px] font-semibold text-heading/55">{known ? tl.noLicenceKnown : tl.noLicenceUnknown}</span>
      {text}
    </div>
  );
}

// ── Quiz ────────────────────────────────────────────────────────────────────────────────────────────────────
function Quiz({ v, state, setState }: { v: LektionView; state: { pick: (number | null)[]; checked: boolean[] }; setState: (s: { pick: (number | null)[]; checked: boolean[] }) => void }) {
  const tl = useT().learn.lesson;
  return (
    <div className="flex flex-col gap-6">
      <Kicker>{tl.steps.quiz}</Kicker>
      {v.quiz.map((q, qi) => {
        const pick = state.pick[qi] ?? null;
        const checked = state.checked[qi] ?? false;
        const right = checked && pick === q.correctIndex;
        return (
          <fieldset key={qi} className="flex flex-col gap-2">
            <legend className="mb-2 text-[16px] font-semibold leading-snug">
              {qi + 1}. {q.question}
            </legend>
            {q.options.map((o, oi) => {
              const on = pick === oi;
              const tone = checked && on ? (right ? "border-[#2f9b67] bg-[#eef8f2]" : "border-[#d9541e] bg-[#fdf0ea]") : on ? "border-[#141416]/35 bg-[#f4f4f6]" : "border-[#e6e6e9] hover:border-[#141416]/25";
              return (
                <label key={oi} className={`flex cursor-pointer items-center gap-3 rounded-[10px] border-[1.5px] px-4 py-2.5 text-[15px] transition has-focus-visible:ring-2 has-focus-visible:ring-[#141416]/20 ${tone} ${right ? "pointer-events-none" : ""}`}>
                  <input type="radio" name={`q${qi}`} className="sr-only" checked={on} onChange={() => setState({ pick: state.pick.map((p, i) => (i === qi ? oi : p)), checked: state.checked.map((c, i) => (i === qi ? true : c)) })} />
                  <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${on ? "border-[#6b6b73]" : "border-[#d4d4d8]"}`}>{on && <span className="size-2.5 rounded-full bg-[#6b6b73]" />}</span>
                  {o}
                  {checked && on && (right ? <CheckIcon size={16} weight="bold" className="ml-auto text-[#2f9b67]" /> : <XIcon size={16} weight="bold" className="ml-auto text-[#d9541e]" />)}
                </label>
              );
            })}
            {checked && !right && <p role="status" className="rounded-[10px] bg-[#f4f4f6] px-3.5 py-2.5 text-[14px] leading-relaxed">{q.explanation} {tl.quizTryAgain}</p>}
          </fieldset>
        );
      })}
    </div>
  );
}

// ── Gennemført ──────────────────────────────────────────────────────────────────────────────────────────────
function Done({ v, proev }: { v: LektionView; proev: Record<number, ProevState> }) {
  const outcomes = Object.values(proev).map((p) => p.outcome);
  const t = useT();
  const td = t.learn.lesson.done;
  const how = outcomes.includes("videre") ? "" : outcomes.includes("loesning") ? td.howSolution : outcomes.includes("hint") ? td.howHint : td.howSelf;
  return (
    <div className="flex flex-col items-start gap-4 py-4">
      <span className="grid size-14 place-items-center rounded-full text-white" style={{ background: BAR }}>
        <CheckIcon size={26} weight="bold" />
      </span>
      <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.02em]">{format(td.title, { nr: v.lesson.nr })}</h2>
      <p className="text-[15.5px] leading-relaxed text-heading/80">{v.outro}</p>
      {how && outcomes.length > 0 && <p className="text-[14px] text-heading/60">{format(td.how, { how })}</p>}
      {v.next && (
        <div className="mt-2 w-full rounded-[10px] border border-[#e6e6e9] px-4 py-3">
          <span className="block text-[12px] font-semibold text-heading/55">{v.next.href.includes("/eksamen/") ? td.exam : t.learn.common.nextLesson} · {format(t.learn.common.minutes, { n: v.next.minutes })}</span>
          <b className="text-[16px]">{v.next.title}</b>
        </div>
      )}
    </div>
  );
}
