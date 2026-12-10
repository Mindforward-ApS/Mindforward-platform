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

export interface SideAdoption {
  thisWeek: "OFTEN" | "ONCE" | "NOT_YET" | null;
  applied: "YES" | "SOME" | "NO" | null;
  learnedNew: "MANY" | "ONE" | "NONE" | null;
  hasNote: boolean;
  used: number;
  of: number;
  minutesSaved: number;
}

const CHOICE_STEPS = [
  {
    q: "Har du brugt AI i dit arbejde denne uge?",
    choices: [
      { v: "OFTEN", t: "Ja, flere gange" },
      { v: "ONCE", t: "Ja, én gang" },
      { v: "NOT_YET", t: "Ikke endnu" },
    ],
  },
  {
    q: "Har du brugt noget af det, du har lært her?",
    choices: [
      { v: "YES", t: "Ja" },
      { v: "SOME", t: "Lidt" },
      { v: "NO", t: "Nej, ikke endnu" },
    ],
  },
  {
    q: "Har du lært en ny skill eller funktion, du ikke kendte?",
    choices: [
      { v: "MANY", t: "Ja, flere" },
      { v: "ONE", t: "Ja, én" },
      { v: "NONE", t: "Nej, ikke denne uge" },
    ],
  },
] as const;
const NOTE_Q = "Hvordan har du implementeret det i dit arbejde?";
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
          <span className="block text-[12.5px] font-semibold">AI i dit arbejde</span>
          <b className="mt-0.5 block text-[17px] font-bold leading-tight">{a.used} af {a.of} uger</b>
          <span className="mt-1 block text-[12.5px] leading-snug">Sparet {formatMinutes(a.minutesSaved)} denne måned</span>
          <button type="button" onClick={() => setStep(0)} className="mt-2 text-[12.5px] font-semibold underline decoration-pf-white/40 underline-offset-2 hover:text-pf-white hover:decoration-pf-white">
            Skift ugens svar
          </button>
        </>
      ) : (
        <>
          <span className="absolute top-2.5 right-3 text-[11.5px] font-semibold text-pf-white/45">{step + 1}/{TOTAL}</span>
          <b className="block pr-7 text-[14px] font-bold leading-snug">{step === 3 ? NOTE_Q : CHOICE_STEPS[step].q}</b>
          {step === 3 ? (
            <form onSubmit={(e) => { e.preventDefault(); if (note.trim().length >= 2) send(); }} className="mt-2 mb-1 flex items-end gap-1.5 rounded-[8px] border border-white/15 p-1.5 focus-within:border-white/35">
              <label htmlFor="adoption-note" className="sr-only">{NOTE_Q}</label>
              <textarea
                id="adoption-note"
                rows={3}
                maxLength={1000}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (note.trim().length >= 2) send(); } }}
                placeholder="Skriv kort …"
                className="min-w-0 flex-1 resize-none bg-transparent text-[13px] leading-snug text-pf-white outline-none placeholder:text-pf-white/40"
              />
              <button type="submit" aria-label="Send" disabled={pending || note.trim().length < 2} className="grid size-6 shrink-0 place-items-center rounded-[4px] bg-pf-white/90 text-[#201613] transition hover:bg-pf-white disabled:opacity-35">
                <ArrowUpIcon size={12} weight="bold" />
              </button>
            </form>
          ) : (
            <div role="group" aria-label="Dit svar" aria-busy={pending} className="-mx-2 mt-1.5 flex flex-col">
              {CHOICE_STEPS[step].choices.map((c) => (
                <button key={c.v} type="button" disabled={pending} onClick={() => pick(c.v)} className="flex h-8 items-center rounded-[10px] px-2 text-left text-[13.5px] font-semibold text-pf-white/75 transition-colors hover:bg-pf-white/[0.06] hover:text-pf-white disabled:opacity-60">
                  {c.t}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
