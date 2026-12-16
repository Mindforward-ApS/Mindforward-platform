"use client";

// The weekly AI-adoption check-in as one compact row in Til dig (Marco 2026-12-16; was a card in the sidebar). Companies
// only. The question with its answers as small buttons; the next question takes its place in the same row, the last one
// is a short free text. When this week's check-in is done the row goes away until next week.
import { useState, useTransition } from "react";
import { ArrowUpIcon } from "@phosphor-icons/react";
import { answerAdoption, answerFollowUp } from "@/app/(learner)/adoption-actions";
import { useT } from "@/components/i18n/I18nProvider";
import { ADOPTION_CHOICES, adoptionStep, nextAdoptionStep, type AdoptionStep, type AdoptionWeek } from "@/lib/adoption-step";

export function AdoptionRow({ a }: { a: AdoptionWeek }) {
  const t = useT();
  const ta = t.app.adoption;
  const [step, setStep] = useState<AdoptionStep>(() => adoptionStep(a));
  const [note, setNote] = useState("");
  const [pending, start] = useTransition();

  const pick = (v: string) =>
    start(async () => {
      const r = step === 0 ? await answerAdoption(v) : step === 1 ? await answerFollowUp({ applied: v }) : await answerFollowUp({ learnedNew: v });
      if (r.ok) setStep(nextAdoptionStep(step, v));
    });
  const send = () =>
    start(async () => {
      const r = await answerFollowUp({ note: note.trim() });
      if (r.ok) {
        setNote("");
        setStep("done");
      }
    });

  // Done: nothing left (the li around it hides when empty; the server drops the row on the next render).
  if (step === "done") return null;
  const q = step === 3 ? ta.noteQ : ta.steps[step].q;
  return (
    <div data-tour="ai-adoption" data-adoption-step={step} className="flex flex-1 flex-col py-3 leading-snug">
      <span className="flex items-baseline gap-2">
        <b className="min-w-0 flex-1 text-[13.5px] font-semibold">{q}</b>
        <span className="shrink-0 text-[12px] text-heading/50">{ta.when}</span>
      </span>
      {step === 3 ? (
        <form onSubmit={(e) => { e.preventDefault(); if (note.trim().length >= 2) send(); }} className="mt-2 flex items-center gap-1.5 rounded-lg border border-[#141416]/15 py-1 pl-2.5 pr-1 focus-within:border-[#141416]/30">
          <label htmlFor="adoption-note" className="sr-only">{ta.noteQ}</label>
          <input
            id="adoption-note"
            maxLength={1000}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={ta.placeholder}
            className="h-6 min-w-0 flex-1 bg-transparent text-[13px] text-heading outline-none placeholder:text-heading/40"
          />
          <button type="submit" data-ink aria-label={t.app.common.send} disabled={pending || note.trim().length < 2} className="grid size-6 shrink-0 place-items-center rounded-[4px] bg-[#141416] text-white transition hover:bg-[#141416]/85 disabled:opacity-35">
            <ArrowUpIcon size={12} weight="bold" />
          </button>
        </form>
      ) : (
        <div role="group" aria-label={ta.answer} aria-busy={pending} className="mt-2 flex flex-wrap gap-1.5">
          {ADOPTION_CHOICES[step].map((v, k) => (
            <button key={v} type="button" disabled={pending} onClick={() => pick(v)} className="h-7 rounded-lg border border-[#141416]/15 px-2.5 text-[12.5px] font-semibold text-heading/80 transition hover:border-[#141416]/30 hover:bg-[#f7f7f8] disabled:opacity-60">
              {ta.steps[step].choices[k as 0]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
