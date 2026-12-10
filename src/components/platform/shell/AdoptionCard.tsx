"use client";

// AI-adoption card in the sidebar (Marco 2026-12-10), where the level card sits for personal accounts. Companies only.
// Once a week a small quiz: "Har du brugt AI i dit arbejde denne uge?", then "Har du brugt noget af det, du har lært
// her?" (skipped after "Ikke endnu"). Afterwards: how many of the last weeks you used AI and the time saved this month.
// The sidebar's own colour with a thin border; the answers look like the sidebar's menu items (grey text, a soft box
// on hover), Marco 2026-12-10.
import { useState, useTransition } from "react";
import { answerAdoption, answerApplied } from "@/app/(learner)/adoption-actions";
import { formatMinutes } from "@/components/platform/gamification/TimeSaver";

export interface SideAdoption {
  thisWeek: "OFTEN" | "ONCE" | "NOT_YET" | null;
  applied: "YES" | "SOME" | "NO" | null;
  used: number;
  of: number;
  minutesSaved: number;
}

const STEPS = [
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
] as const;

type Step = 0 | 1 | "done";

function firstStep(a: SideAdoption): Step {
  if (a.thisWeek === null) return 0;
  if (a.thisWeek !== "NOT_YET" && a.applied === null) return 1;
  return "done";
}

export function AdoptionCard({ a }: { a: SideAdoption }) {
  const [step, setStep] = useState<Step>(() => firstStep(a));
  const [pending, start] = useTransition();
  const pick = (v: string) =>
    start(async () => {
      if (step === 0) {
        const r = await answerAdoption(v);
        if (r.ok) setStep(v === "NOT_YET" ? "done" : 1);
      } else {
        const r = await answerApplied(v);
        if (r.ok) setStep("done");
      }
    });

  return (
    <div data-tour="ai-adoption" className="relative mb-3 overflow-hidden rounded-[10px] border border-white/15 px-3.5 pt-2.5 pb-1.5 text-pf-white/75">
      {step !== "done" ? (
        <>
          <span className="absolute top-2.5 right-3 text-[11.5px] font-semibold text-pf-white/45">{step + 1}/2</span>
          <b className="block pr-7 text-[14px] font-bold leading-snug">{STEPS[step].q}</b>
          <div role="group" aria-label="Dit svar" aria-busy={pending} className="-mx-2 mt-1.5 flex flex-col">
            {STEPS[step].choices.map((c) => (
              <button key={c.v} type="button" disabled={pending} onClick={() => pick(c.v)} className="flex h-7 items-center rounded-[12px] px-2 text-left text-[13.5px] font-semibold text-pf-white/75 transition-colors hover:bg-pf-white/[0.06] hover:text-pf-white disabled:opacity-60">
                {c.t}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <span className="block text-[12.5px] font-semibold">AI i dit arbejde</span>
          <b className="mt-0.5 block text-[17px] font-bold leading-tight">{a.used} af {a.of} uger</b>
          <span className="mt-1 block text-[12.5px] leading-snug">Sparet {formatMinutes(a.minutesSaved)} denne måned</span>
          <button type="button" onClick={() => setStep(0)} className="mt-2 text-[12.5px] font-semibold underline decoration-pf-white/40 underline-offset-2 hover:text-pf-white hover:decoration-pf-white">
            Skift ugens svar
          </button>
        </>
      )}
    </div>
  );
}
