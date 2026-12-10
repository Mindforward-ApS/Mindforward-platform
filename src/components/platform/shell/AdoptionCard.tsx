"use client";

// AI-adoption card in the sidebar (Marco 2026-12-10), where the level card sits for personal accounts. Companies only:
// once a week "Har du brugt AI i dit arbejde denne uge?", then how many of the last weeks you used AI and the time
// saved this month. Same orange card as the level card.
import { useState, useTransition } from "react";
import { answerAdoption } from "@/app/(learner)/adoption-actions";
import { formatMinutes } from "@/components/platform/gamification/TimeSaver";

export interface SideAdoption {
  thisWeek: "OFTEN" | "ONCE" | "NOT_YET" | null;
  used: number;
  of: number;
  minutesSaved: number;
}

const CHOICES = [
  { v: "OFTEN", t: "Ja, flere gange" },
  { v: "ONCE", t: "Ja, én gang" },
  { v: "NOT_YET", t: "Ikke endnu" },
] as const;

const BG = "radial-gradient(120% 90% at 100% 0%, rgba(255,197,66,.55) 0%, transparent 60%), linear-gradient(160deg, #FF8A3D 0%, #F2602F 55%, #E2453A 100%)";

export function AdoptionCard({ a }: { a: SideAdoption }) {
  const [asking, setAsking] = useState(a.thisWeek === null);
  const [pending, start] = useTransition();
  const pick = (v: (typeof CHOICES)[number]["v"]) =>
    start(async () => {
      const r = await answerAdoption(v);
      if (r.ok) setAsking(false);
    });

  return (
    <div data-tour="ai-adoption" className="relative mb-2 overflow-hidden rounded-[10px] px-3.5 py-2.5 text-white shadow-[0_14px_30px_-14px_rgba(236,51,59,.6)]" style={{ background: BG }}>
      {asking ? (
        <>
          <b className="block text-[14px] font-bold leading-snug">Har du brugt AI i dit arbejde denne uge?</b>
          <div role="group" aria-label="Dit svar" aria-busy={pending} className="mt-2 flex flex-col gap-1">
            {CHOICES.map((c) => (
              <button key={c.v} type="button" disabled={pending} onClick={() => pick(c.v)} data-keep-light className="h-7 rounded-[6px] bg-white text-[12.5px] font-semibold text-[#E2453A] transition hover:bg-white/90 disabled:opacity-60">
                {c.t}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <span className="block text-[12.5px] font-semibold text-white/85">AI i dit arbejde</span>
          <b className="mt-0.5 block text-[17px] font-bold leading-tight">{a.used} af {a.of} uger</b>
          <span className="mt-1 block text-[12.5px] leading-snug text-white/85">Sparet {formatMinutes(a.minutesSaved)} denne måned</span>
          <button type="button" onClick={() => setAsking(true)} className="mt-2 text-[12.5px] font-semibold text-white underline decoration-white/50 underline-offset-2 hover:decoration-white">
            Skift ugens svar
          </button>
        </>
      )}
    </div>
  );
}
