"use client";

// Trin 3 · Quiz: 1–3 questions, one at a time, big A/B/C cards, no timer. A wrong answer is marked (icon + text, not
// only red) with an explanation that points back to the exercise; the learner can try again at once and never fails.
// Whether every question was right on the first try is tracked for "Ren plade".
import { useRef, useState } from "react";
import { CheckCircleIcon, XCircleIcon } from "@phosphor-icons/react";
import { checkQuizAnswer } from "@/app/(learner)/forloeb/flow-actions";
import type { FlowView, LessonRef } from "@/server/lessonflow/service";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n";

export interface QuizState {
  q: number;
  /** Final right answer per question. */
  answers: (number | null)[];
  /** Wrong option indexes per question. */
  wrong: number[][];
  explanation: string;
}

export const initialQuiz = (n: number): QuizState => ({ q: 0, answers: Array(n).fill(null), wrong: Array.from({ length: n }, () => []), explanation: "" });

export function Quiz({ v, lesson, state, onState, onMiwa }: { v: FlowView; lesson: LessonRef; state: QuizState; onState: (s: QuizState) => void; onMiwa: (line: string) => void }) {
  const [pending, setPending] = useState<number | null>(null);
  const [error, setError] = useState("");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const q = v.quiz[state.q]!;
  const right = state.answers[state.q];
  const wrong = state.wrong[state.q] ?? [];
  const tq = useT().learn.flow.quiz;

  const pick = async (i: number) => {
    if (pending !== null || right !== null || wrong.includes(i)) return;
    setPending(i);
    setError("");
    const r = await checkQuizAnswer(lesson, state.q, i);
    setPending(null);
    if (!r.ok) {
      setError(tq.checkFailed);
      return;
    }
    if (r.correct) {
      onState({ ...state, answers: state.answers.map((a, k) => (k === state.q ? i : a)), explanation: "" });
      onMiwa(v.tutorLines.right);
    } else {
      onState({ ...state, wrong: state.wrong.map((w, k) => (k === state.q ? [...w, i] : w)), explanation: r.explanation ?? "" });
      onMiwa(v.tutorLines.wrong);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-[13.5px] font-semibold text-heading/70">{format(tq.questionOf, { n: state.q + 1, total: v.quiz.length })}</p>
      <h1 id="lf-q" className="text-[22px] font-extrabold leading-snug tracking-[-0.02em]">{q.question}</h1>
      <ul aria-labelledby="lf-q" className="flex max-w-[720px] flex-col gap-2.5">
        {q.options.map((o, i) => {
          const isRight = right === i, isWrong = wrong.includes(i);
          const tone = isRight ? "border-[#1F7A4D] bg-[#ecf7f0]" : isWrong ? "border-[#B42318] bg-[#fdeeed]" : "border-[var(--pf-ebe4e0)] bg-pf-white hover:border-[#141416]/35";
          return (
            <li key={o}>
              <button
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                onClick={() => void pick(i)}
                aria-pressed={isRight}
                aria-disabled={right !== null || isWrong || undefined}
                aria-describedby={isWrong && state.explanation ? "lf-expl" : undefined}
                className={`flex w-full items-center gap-4 rounded-[10px] border-2 px-4 py-4 text-left text-[15.5px] transition-colors ${tone} ${pending === i ? "opacity-70" : ""}`}
              >
                <b className={`grid size-9 shrink-0 place-items-center rounded-full text-[14px] ${isRight ? "bg-[#1F7A4D] text-pf-white" : isWrong ? "bg-[#B42318] text-pf-white" : "border-2 border-[#141416]/20"}`} aria-hidden>{"ABCD"[i]}</b>
                <span className="min-w-0 flex-1"><span className="sr-only">{format(tq.answer, { letter: "ABCD"[i] ?? "" })}</span>{o}</span>
                {isRight && <span className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#1F7A4D]"><CheckCircleIcon size={20} weight="fill" aria-hidden />{tq.right}</span>}
                {isWrong && <span className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#B42318]"><XCircleIcon size={20} weight="fill" aria-hidden />{tq.wrong}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="max-w-[720px]">
        {state.explanation && right === null && (
          <p id="lf-expl" className="rounded-[10px] border border-[#B42318]/30 bg-[#fdeeed] px-4 py-3 text-[14.5px] leading-relaxed">
            <b>{tq.notQuite}</b> {state.explanation} {tq.tryAgain}
          </p>
        )}
        {right !== null && <p className="text-[14.5px] font-semibold text-[#1F7A4D]">{tq.rightAnswer}</p>}
        {error && <p role="alert" className="text-[14px] font-semibold text-[#B42318]">{error}</p>}
      </div>
    </div>
  );
}
