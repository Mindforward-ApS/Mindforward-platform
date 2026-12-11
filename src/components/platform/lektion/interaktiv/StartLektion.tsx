"use client";

// Lesson 1 (spec 2026-12-01, screen 8): Sofia shows what she already knows from onboarding (never asks it again) and asks
// three questions, one at a time. Answers are saved as the learner's context (Min kontekst) and reused in later
// exercises. If a context already exists, Sofia shows it and asks whether it still fits.
import Link from "next/link";
import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { ONBOARDING, store, useStore } from "./store";
import { BTN, CARD, GHOST, ORANGE, SofiaCard } from "./ui";

const QUESTIONS = [
  { key: "opgaver", q: "Hvilke tre opgaver bruger du mest tid på? Skriv dem gerne på hver sin linje.", ph: "Opfølgning efter møder\nTilbud\nSvar på kundemails" },
  { key: "modtagere", q: "Hvem skriver du typisk til?", ph: "Fx indkøbschefer i mellemstore virksomheder" },
  { key: "eksempel", q: "Indsæt et eksempel på noget, du har skrevet for nylig. Fjern navne og tal først. Du kan også springe over.", ph: "Indsæt en kort tekst …", skip: true },
] as const;

export function StartLektion() {
  const existing = useStore(() => store.kontekst(), null);
  const [step, setStep] = useState(-1); // -1 = intro, 0..2 = questions, 3 = done
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const [draft, setDraft] = useState("");

  const answer = (skip = false) => {
    const a = skip ? "" : draft.trim();
    if (!a && !skip) return;
    const next = [...answers]; next[step] = a; setAnswers(next); setDraft("");
    if (step === 2) {
      store.saveKontekst({ opgaver: next[0].split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 3), modtagere: next[1], eksempel: next[2] });
      store.marker("start", { gennemfoert: true, loest: true });
    }
    setStep(step + 1);
  };

  const shown = (i: number) => (i === 0 ? answers[0].split("\n").filter(Boolean).join(", ") : answers[i] || "Sprunget over");

  return (
    <div className="flex flex-col gap-3.5 text-heading">
      <nav aria-label="Brødkrummer" className="flex items-center gap-2 text-[14px] font-medium">
        <Link href="/lektion" className="grid size-10 place-items-center rounded-full border border-[#141416]/15 bg-pf-white hover:border-[#141416]/35" aria-label="Tilbage"><ArrowLeftIcon size={16} weight="bold" /></Link>
        <Link href="/lektion" className="ml-1 hover:underline">ChatGPT</Link><CaretRightIcon size={12} weight="bold" className="text-heading/50" />
        <span>Modul 1</span><CaretRightIcon size={12} weight="bold" className="text-heading/50" />
        <span className="font-semibold">Lektion 1</span>
      </nav>
      <header>
        <h1 className="text-[24px] font-bold leading-tight tracking-[-0.02em]">Fortæl Sofia om dit arbejde</h1>
        <p className="mt-1 text-[13px] text-heading/55">ChatGPT · ca. 5 min · Tre spørgsmål</p>
      </header>

      <section className={`${CARD} mx-auto flex w-full max-w-[820px] flex-col gap-3.5 p-5`}>
        <SofiaCard title="Velkommen">
          Hej Nicholas. Fra din opstart ved jeg, at du er <b className="text-pf-white">{ONBOARDING.rolle.toLowerCase()}</b>, {ONBOARDING.niveau.toLowerCase()}, vil {ONBOARDING.maal.toLowerCase()} og har cirka {ONBOARDING.tid}. Nu vil jeg gerne vide lidt mere om dit arbejde, så eksemplerne passer til dig.
        </SofiaCard>

        {existing && step === -1 && (
          <SofiaCard title="Det ved jeg allerede">
            Du har tidligere fortalt mig, at du bruger mest tid på {existing.opgaver.join(", ").toLowerCase()}, og at du skriver til {existing.modtagere.toLowerCase() || "forskellige"}. Passer det stadig?
            <span className="mt-3 flex gap-2">
              <Link href="/lektion/kontekst" className="inline-flex h-9 items-center rounded-[8px] px-4 text-[13px] font-semibold text-pf-white" style={{ background: ORANGE }}>Ja, det passer</Link>
              <button type="button" onClick={() => setStep(0)} className="inline-flex h-9 items-center rounded-[8px] border border-pf-white/30 px-4 text-[13px] font-semibold text-pf-white hover:bg-pf-white/10">Ret det</button>
            </span>
          </SofiaCard>
        )}
        {!existing && step === -1 && <div className="flex justify-end"><button type="button" onClick={() => setStep(0)} className={BTN} style={{ background: ORANGE }}>Lad os starte<ArrowRightIcon size={15} weight="bold" /></button></div>}

        {/* Questions one at a time, answered ones stay visible above */}
        {QUESTIONS.map((q, i) => i <= step && i <= 2 && (
          <div key={q.key} className="flex flex-col gap-2.5">
            <SofiaCard title={`Spørgsmål ${i + 1} af 3`}>{q.q}</SofiaCard>
            {i < step && <div className="flex justify-end"><p className="max-w-[80%] whitespace-pre-line rounded-[10px] rounded-br-[6px] bg-[#f4f4f6] px-4 py-2.5 text-[14px]">{shown(i)}</p></div>}
          </div>
        ))}

        {step >= 0 && step <= 2 && (
          <div>
            <form onSubmit={(e) => { e.preventDefault(); answer(); }} className="flex items-end gap-2 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-1.5 pl-3 focus-within:border-[#141416]/35">
              <label htmlFor="ctx-draft" className="sr-only">Dit svar</label>
              <textarea id="ctx-draft" rows={step === 0 ? 3 : 2} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={QUESTIONS[step].ph} className="min-h-11 flex-1 resize-none bg-transparent py-2 text-[14px] outline-none placeholder:text-heading/40" />
              <button type="submit" aria-label="Send svar" disabled={!draft.trim()} className="grid size-10 shrink-0 place-items-center rounded-full text-pf-white disabled:opacity-45" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={17} weight="fill" /></button>
            </form>
            <div className="mt-1.5 flex items-center justify-between px-1">
              <p className="text-[11.5px] text-heading/50">Skriv ikke personoplysninger, kundenavne eller fortrolige tal her.</p>
              {"skip" in QUESTIONS[step] && <button type="button" onClick={() => answer(true)} className="text-[12.5px] font-semibold text-heading/65 hover:underline">Spring over</button>}
            </div>
          </div>
        )}

        {step === 3 && (
          <>
            <SofiaCard title="Det var det">
              Tak. Det, du lige har gjort, er at give kontekst: hvem du er, hvad du laver, og hvem du skriver til. Det er den vigtigste færdighed i hele kurset, og nu bruger jeg det i dine øvelser. Du kan altid se og rette det under Min kontekst.
            </SofiaCard>
            <div className="flex flex-wrap justify-end gap-3">
              <Link href="/lektion/projekt" className={GHOST}>Se Min kontekst</Link>
              <Link href="/lektion/kontekst" className={BTN} style={{ background: ORANGE }}>Næste lektion<ArrowRightIcon size={15} weight="bold" /></Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
