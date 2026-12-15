"use client";

// AI-adoption card in the sidebar (Marco 2026-12-10), where the level card sits for personal accounts. Companies only.
// Once a week a small quiz of four questions; "Ikke endnu" to the first ends it. The last one is a short free text with
// a small send button. Afterwards: how many of the last weeks you used AI and the time saved this month.
// The sidebar's own colour with a thin border; the answers look like the sidebar's menu items (grey text, a soft box
// on hover).
import { useState, useTransition } from "react";
import { ArrowUpIcon } from "@phosphor-icons/react";
import { answerAdoption, answerFollowUp } from "@/app/(learner)/adoption-actions";
import { formatMinutes } from "@/components/platform/gamification/TimeSaver";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n";

export interface SideAdoption {
  thisWeek: "OFTEN" | "ONCE" | "NOT_YET" | null;
  applied: "YES" | "SOME" | "NO" | null;
  learnedNew: "MANY" | "ONE" | "NONE" | null;
  hasNote: boolean;
  used: number;
  of: number;
  minutesSaved: number;
}

// The answer values per step; the questions and choice texts are t.app.adoption.steps (same order).
const CHOICE_STEPS = [["OFTEN", "ONCE", "NOT_YET"], ["YES", "SOME", "NO"], ["MANY", "ONE", "NONE"]] as const;
const TOTAL = 4;

type Step = 0 | 1 | 2 | 3 | "done";

function firstStep(a: SideAdoption): Step {
  if (a.thisWeek === null) return 0;
  if (a.thisWeek === "NOT_YET") return "done";
  if (a.applied === null) return 1;
  if (a.learnedNew === null) return 2;
  if (!a.hasNote) return 3;
  return "done";
}

export function AdoptionCard({ a }: { a: SideAdoption }) {
  const t = useT();
  const ta = t.app.adoption;
  const [step, setStep] = useState<Step>(() => firstStep(a));
  const [note, setNote] = useState("");
  const [pending, start] = useTransition();

  const pick = (v: string) =>
    start(async () => {
      if (step === 0) {
        const r = await answerAdoption(v);
        if (r.ok) setStep(v === "NOT_YET" ? "done" : 1);
      } else if (step === 1) {
        const r = await answerFollowUp({ applied: v });
        if (r.ok) setStep(2);
      } else if (step === 2) {
        const r = await answerFollowUp({ learnedNew: v });
        if (r.ok) setStep(3);
      }
    });
  const send = () =>
    start(async () => {
      const r = await answerFollowUp({ note: note.trim() });
      if (r.ok) {
        setNote("");
        setStep("done");
      }
    });

  return (
    <div data-tour="ai-adoption" className="relative mb-5 overflow-hidden rounded-[10px] border border-white/15 px-3.5 py-2.5 text-pf-white/75">
      {step === "done" ? (
        <>
          <span className="block text-[12.5px] font-semibold">{ta.title}</span>
          <b className="mt-0.5 block text-[17px] font-bold leading-tight">{format(ta.weeks, { used: a.used, of: a.of })}</b>
          {/* Time saved comes from real check-ins only; nothing to show until there is some (no "0 min"). */}
          {a.minutesSaved > 0 && <span className="mt-1 block text-[12.5px] leading-snug">{format(ta.saved, { time: formatMinutes(a.minutesSaved, t) })}</span>}
          <button type="button" onClick={() => setStep(0)} className="mt-2 text-[12.5px] font-semibold underline decoration-pf-white/40 underline-offset-2 hover:text-pf-white hover:decoration-pf-white">
            {ta.change}
          </button>
        </>
      ) : (
        <>
          {/* What the card is (FEJLLISTE 37): a short weekly check-in, the question number out of four. */}
          <span className="flex items-center justify-between gap-2 text-[11.5px] font-semibold text-pf-white/50"><span>{ta.weekly}</span><span>{format(ta.questionOf, { n: step + 1, total: TOTAL })}</span></span>
          <b className="mt-1 block text-[14px] font-bold leading-snug">{step === 3 ? ta.noteQ : ta.steps[step].q}</b>
          {step === 3 ? (
            <form onSubmit={(e) => { e.preventDefault(); if (note.trim().length >= 2) send(); }} className="mt-2 mb-1 flex items-end gap-1.5 rounded-[8px] border border-white/15 p-1.5 focus-within:border-white/35">
              <label htmlFor="adoption-note" className="sr-only">{ta.noteQ}</label>
              <textarea
                id="adoption-note"
                rows={3}
                maxLength={1000}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (note.trim().length >= 2) send(); } }}
                placeholder={ta.placeholder}
                className="min-w-0 flex-1 resize-none bg-transparent text-[13px] leading-snug text-pf-white outline-none placeholder:text-pf-white/40"
              />
              <button type="submit" aria-label={t.app.common.send} disabled={pending || note.trim().length < 2} className="grid size-6 shrink-0 place-items-center rounded-[4px] bg-pf-white/90 text-[#201613] transition hover:bg-pf-white disabled:opacity-35">
                <ArrowUpIcon size={12} weight="bold" />
              </button>
            </form>
          ) : (
            <div role="group" aria-label={ta.answer} aria-busy={pending} className="-mx-2 mt-1.5 flex flex-col">
              {CHOICE_STEPS[step].map((v, k) => (
                <button key={v} type="button" disabled={pending} onClick={() => pick(v)} className="flex h-8 items-center rounded-[10px] px-2 text-left text-[13.5px] font-semibold text-pf-white/75 transition-colors hover:bg-pf-white/[0.06] hover:text-pf-white disabled:opacity-60">
                  {ta.steps[step].choices[k as 0]}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
