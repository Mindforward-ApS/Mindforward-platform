"use client";

// Mission i rigtigt arbejde (spec 4): the module's mission, "Markér som udført", then a short check-in: how did it go,
// about how much time it saved (pre-filled estimate) and an optional note. Answers are saved per user/org/module for
// later ROI reports. XP, the time saver and "Sparet en time" update at once.
import Link from "next/link";
import { useState } from "react";
import { ArrowLeftIcon, CheckIcon, FlagIcon } from "@phosphor-icons/react";
import { checkInMission } from "@/app/(learner)/gamification-actions";
import { gamification } from "@/components/platform/gamification/store";
import { TimeSaver } from "@/components/platform/gamification/TimeSaver";
import { ACCENT_TEXT, ORANGE_AA } from "@/components/platform/gamification/tokens";
import { Segmented } from "./parts";

type Outcome = "good" | "okay" | "failed";
const OUTCOMES = [{ id: "good" as const, label: "Godt" }, { id: "okay" as const, label: "Okay" }, { id: "failed" as const, label: "Det virkede ikke" }];
const MINUTES = [0, 5, 15, 30, 60] as const;
type Minutes = (typeof MINUTES)[number];

export interface MissionData {
  courseHref: string;
  toolName: string;
  module: { nr: number; title: string; slug: string };
  mission: { title: string; description: string; minutesSaved: Minutes; xp: number };
  moduleCompleted: boolean;
  checkIn: { outcome: string; minutesSaved: number } | null;
  minutesThisMonth: number;
}

export function MissionCheckIn({ d }: { d: MissionData }) {
  const [open, setOpen] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>("good");
  const [minutes, setMinutes] = useState<Minutes>(d.mission.minutesSaved);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ minutes: number; total: number } | null>(d.checkIn ? { minutes: d.checkIn.minutesSaved, total: d.minutesThisMonth } : null);

  const submit = async () => {
    setBusy(true);
    setError("");
    const r = await checkInMission({ moduleSlug: d.module.slug, outcome, minutesSaved: minutes, note: note.trim() || undefined });
    setBusy(false);
    if (!r.ok) {
      setError(r.error === "NOT_COMPLETED" ? "Gennemfør modulet først." : r.error === "ALREADY" ? "Du har allerede svaret på denne mission." : "Det blev ikke gemt. Prøv igen.");
      return;
    }
    setDone({ minutes, total: r.minutesThisMonth });
    gamification.announce(r.gamification);
  };

  return (
    <div data-lf-root className="mx-auto flex max-w-[760px] flex-col gap-4 text-heading">
      <Link href={d.courseHref} className="inline-flex w-fit items-center gap-2 text-[14px] font-semibold hover:underline"><ArrowLeftIcon size={15} weight="bold" aria-hidden />{d.toolName} · Modul {d.module.nr}: {d.module.title}</Link>
      <section className="rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-6">
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-[#f4f4f6]" aria-hidden><FlagIcon size={22} weight="fill" style={{ color: ACCENT_TEXT }} /></span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-heading/70">Mission i rigtigt arbejde · +{d.mission.xp} XP</p>
            <h1 className="mt-0.5 text-[24px] font-extrabold leading-tight tracking-[-0.02em]">{d.mission.title}</h1>
            <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed">{d.mission.description}</p>
          </div>
        </div>

        {!d.moduleCompleted && !done && (
          <p className="mt-5 rounded-[10px] bg-[#f7f7f8] px-4 py-3 text-[14.5px]">Missionen åbner, når du har gennemført modulets lektioner. <Link href={d.courseHref} className="font-semibold underline">Gå til forløbet</Link></p>
        )}

        {d.moduleCompleted && !done && !open && (
          <button type="button" onClick={() => setOpen(true)} className="mt-5 inline-flex h-11 items-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white" style={{ background: ORANGE_AA }}>
            <CheckIcon size={16} weight="bold" aria-hidden />Markér som udført
          </button>
        )}

        {d.moduleCompleted && !done && open && (
          <form onSubmit={(e) => { e.preventDefault(); void submit(); }} className="mt-5 flex flex-col gap-5 border-t border-[var(--pf-ebe4e0)] pt-5">
            <div>
              <p id="m-q1" className="text-[15px] font-bold">1. Hvordan gik det?</p>
              <div className="mt-2"><Segmented label="Hvordan gik det?" role="radiogroup" value={outcome} options={OUTCOMES} onChange={setOutcome} /></div>
            </div>
            <div>
              <p className="text-[15px] font-bold">2. Hvor meget tid sparede du cirka?</p>
              <p className="text-[13px] text-heading/70">Vi har foreslået {d.mission.minutesSaved} min. Ret det, hvis det passer bedre.</p>
              <div className="mt-2"><Segmented label="Tid sparet" role="radiogroup" value={String(minutes) as `${Minutes}`} options={MINUTES.map((m) => ({ id: String(m) as `${Minutes}`, label: m === 60 ? "60+ min" : `${m} min` }))} onChange={(v) => setMinutes(Number(v) as Minutes)} /></div>
            </div>
            <label className="block">
              <span className="text-[15px] font-bold">3. Vil du fortælle mere? <span className="font-normal text-heading/70">(valgfrit)</span></span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={1000} className="mt-2 w-full resize-none rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#fbfbfc] p-3 text-[14.5px] outline-none focus:border-[#141416]/35" placeholder="Fx hvad du brugte det til" />
            </label>
            <div className="flex items-center gap-3">
              <button type="submit" disabled={busy} className="inline-flex h-11 items-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white disabled:opacity-60" style={{ background: ORANGE_AA }}>{busy ? "Gemmer …" : "Gem tjek-ind"}</button>
              {error && <p role="alert" className="text-[14px] font-semibold text-[#B42318]">{error}</p>}
            </div>
          </form>
        )}

        {done && (
          <div className="mt-5 flex flex-col gap-4 border-t border-[var(--pf-ebe4e0)] pt-5" role="status">
            <p className="text-[15.5px] font-bold">Mission gennemført. Tak for dit svar!</p>
            <TimeSaver minutes={done.total} from={d.checkIn ? undefined : d.minutesThisMonth} />
          </div>
        )}
      </section>
    </div>
  );
}
