"use client";

// Short lesson (spec 2026-12-01, "Kort lektion"): SE as text -> PRØV (light type "Vælg den bedste") -> FEEDBACK -> VIDERE.
// Covers design screens 1 (SE with text), 4 (light exercise) and 5 (the hint ladder). Sofia assesses the choice and the
// one-sentence reason against an answer key. No AI yet.
import Link from "next/link";
import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon, CheckIcon } from "@phosphor-icons/react";
import type { Outcome } from "./indhold";
import { store } from "./store";
import { BROWN, BTN, CARD, GHOST, ORANGE, OUTCOME, Sofia, SofiaCard, Steps, type Phase } from "./ui";

const TEXT = [
  "Den samme opgave kan give tre helt forskellige svar, alt efter hvor meget du fortæller.",
  "En god prompt svarer på tre spørgsmål: Hvem skriver du til? Hvad vil du opnå? Hvilket format skal det have? Mangler ét af dem, gætter ChatGPT, og så bliver svaret generelt.",
  "Du behøver ikke skrive langt. To eller tre sætninger med de tre ting er nok.",
];
const OPTIONS = [
  "Skriv en mail til en kunde.",
  "Skriv en mail til en kunde, som var i tvivl om prisen på vores møde.",
  "Skriv en kort mail til en indkøbschef, som var i tvivl om prisen på vores møde. Målet er et nyt møde i næste uge. Uformel tone, højst 100 ord.",
];
const CORRECT = 2;
const HINTS = [
  "Kig efter den prompt, hvor ChatGPT skal gætte mindst.",
  "Den bedste prompt fortæller både, hvem modtageren er, hvad målet er, og hvilket format mailen skal have.",
  "Det er C. Den er den eneste, der nævner modtager (indkøbschef), mål (nyt møde) og format (kort, uformel, højst 100 ord).",
];

function assess(pick: number, why: string): { outcome: Outcome; text: string } {
  const reason = /modtager|indkøbschef|mål|møde|format|ord|tone|kontekst|hvem|kort/i.test(why);
  if (pick === CORRECT && reason) return { outcome: "loest", text: "Rigtigt valgt, og din begrundelse rammer det: C fortæller hvem, hvad og hvordan. Det er netop de tre ting, der gør svaret brugbart." };
  if (pick === CORRECT) return { outcome: "naesten", text: "Rigtigt valgt. Prøv at sige med egne ord, hvad C har, som de andre mangler. Tænk på modtager, mål og format." };
  if (pick === 1) return { outcome: "naesten", text: "B er bedre end A, fordi den siger, hvad mødet handlede om. Men den mangler mål og format. Kig på C igen." };
  return { outcome: "proev_igen", text: "A giver ChatGPT næsten intet at gå ud fra, så svaret bliver generelt. Find den prompt, der fortæller mest om modtager, mål og format." };
}

export function VaelgLektion() {
  const [phase, setPhase] = useState<Phase>("se");
  const [pick, setPick] = useState<number | null>(null);
  const [why, setWhy] = useState("");
  const [hints, setHints] = useState(0);
  const [result, setResult] = useState<{ outcome: Outcome; text: string } | null>(null);
  const [disagree, setDisagree] = useState(false);
  const finish = () => { setPhase("videre"); store.marker("vaelg", { gennemfoert: true, loest: result?.outcome === "loest" }); };

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:min-h-[calc(100svh-5rem)]">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
        <nav aria-label="Brødkrummer" className="flex items-center gap-2 text-[14px] font-medium">
          <Link href="/lektion" className="grid size-10 place-items-center rounded-full border border-[#141416]/15 bg-pf-white hover:border-[#141416]/35" aria-label="Tilbage"><ArrowLeftIcon size={16} weight="bold" /></Link>
          <Link href="/lektion" className="ml-1 hover:underline">ChatGPT</Link><CaretRightIcon size={12} weight="bold" className="text-heading/50" />
          <span>Modul 1</span><CaretRightIcon size={12} weight="bold" className="text-heading/50" />
          <span className="font-semibold">Lektion 3</span>
        </nav>
        <Steps phase={phase} assessed={result !== null} />
      </div>
      <header>
        <h1 className="text-[24px] font-bold leading-tight tracking-[-0.02em]">Vælg den bedste prompt</h1>
        <p className="mt-1 text-[13px] text-heading/55">ChatGPT · ca. 4 min · Kort lektion</p>
      </header>

      {phase === "videre" ? (
        <div className="grid flex-1 place-items-center">
          <div className={`${CARD} flex w-full max-w-[640px] flex-col items-center gap-5 p-8 text-center`}>
            <span className="grid size-14 place-items-center rounded-[10px] text-pf-white" style={{ background: ORANGE }}><CheckIcon size={26} weight="bold" /></span>
            <div className="w-full text-left"><SofiaCard title="Godt gået">Nu kan du se forskel på en svag og en stærk prompt. I næste lektion lærer du at styre formatet, så du får en punktliste, når du vil have en punktliste.</SofiaCard></div>
            {result && <p className="text-[13.5px] text-heading/65">Din øvelse: <b className="text-heading">{OUTCOME[result.outcome].label}</b> · Lektionen er gennemført</p>}
            <div className="flex gap-3"><Link href="/lektion" className={GHOST}>Til kursusoverblikket</Link><Link href="/lektion" className={BTN} style={{ background: ORANGE }}>Næste lektion: Styr formatet<ArrowRightIcon size={15} weight="bold" /></Link></div>
          </div>
        </div>
      ) : (
        <div className={`grid flex-1 gap-4 ${phase === "se" ? "" : "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"}`}>
          {/* SE with text */}
          <div className="flex flex-col gap-3.5">
            <SofiaCard title="Introduktion">Hej Nicholas. Her er en kort en. Du skal se tre udgaver af den samme prompt og finde den bedste. Det tager cirka fire minutter.</SofiaCard>
            <section className={`${CARD} p-5`}>
              <div className="flex items-baseline justify-between gap-3"><h2 className="text-[16px] font-bold">Tre ting gør forskellen</h2><span className="text-[12px] text-heading/50">Opdateret 1. december 2026</span></div>
              <div className="mt-2 space-y-2.5 text-[14.5px] leading-relaxed text-heading/80">{TEXT.map((t) => <p key={t}>{t}</p>)}</div>
              {phase === "se" && <div className="mt-4 flex justify-end"><button type="button" onClick={() => setPhase("proev")} className={BTN} style={{ background: ORANGE }}>Prøv selv<ArrowRightIcon size={15} weight="bold" /></button></div>}
            </section>
          </div>

          {/* PRØV: Vælg den bedste */}
          {phase === "proev" && (
            <section className={`${CARD} flex flex-col gap-3.5 p-5`} aria-label="Øvelse">
              <div className="flex items-center justify-between"><b className="text-[15px] font-semibold">Øvelse · Vælg den bedste</b></div>
              <SofiaCard title="Din opgave">Hvilken af de tre prompts giver det mest brugbare svar? Vælg én, og skriv én sætning om hvorfor.</SofiaCard>
              <ul className="flex flex-col gap-2.5">
                {OPTIONS.map((o, i) => {
                  const on = pick === i;
                  return (
                    <li key={o}>
                      <button type="button" onClick={() => setPick(i)} aria-pressed={on} className={`flex w-full items-start gap-3 rounded-[10px] border px-4 py-3 text-left text-[14px] leading-relaxed transition ${on ? "border-[#141416]/35 bg-[#f4f4f6]" : "border-[var(--pf-ebe4e0)] hover:bg-[#f7f7f8]"}`}>
                        <b className={`grid size-7 shrink-0 place-items-center rounded-full text-[13px] ${on ? "text-pf-white" : "border border-[#141416]/20"}`} style={on ? { background: ORANGE } : undefined}>{"ABC"[i]}</b>
                        <span className="pt-0.5">{o}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <label className="block"><span className="text-[13px] font-semibold">Hvorfor? (én sætning)</span>
                <input value={why} onChange={(e) => setWhy(e.target.value)} placeholder="Fx: Den fortæller, hvem jeg skriver til, og hvad jeg vil opnå." className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] px-4 text-[14px] outline-none focus:border-[#141416]/35" />
              </label>
              {/* Hint ladder: one step per click (screen 5) */}
              {HINTS.slice(0, hints).map((h, i) => <SofiaCard key={h} title={`Hjælp ${i + 1} af 3`}>{h}</SofiaCard>)}
              {result && (
                <div className="flex gap-3 rounded-[10px] p-4 text-pf-white" style={{ background: BROWN }}>
                  <Sofia size={38} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2"><p className="text-[12.5px] font-semibold text-[#FFC542]">Sofia · Bedømmelse</p><span className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${OUTCOME[result.outcome].tone}`}>{OUTCOME[result.outcome].label}</span></div>
                    <p className="mt-2 text-[14px] leading-relaxed text-pf-white/90">{result.text}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button type="button" onClick={finish} className="inline-flex h-9 items-center gap-1.5 rounded-[8px] px-4 text-[13px] font-semibold text-pf-white" style={{ background: ORANGE }}>Videre<ArrowRightIcon size={13} weight="bold" /></button>
                      <button type="button" onClick={() => setDisagree(true)} disabled={disagree} className="ml-auto text-[12px] text-pf-white/55 hover:underline disabled:no-underline">{disagree ? "Tak, vi kigger på det" : "Det er jeg uenig i"}</button>
                    </div>
                  </div>
                </div>
              )}
              <div className="mt-auto flex items-center gap-2 border-t border-[#f0f0f2] pt-3">
                <button type="button" onClick={() => setHints((h) => Math.min(3, h + 1))} disabled={hints >= 3} className={GHOST}>Spørg Sofia{hints > 0 && <span className="text-heading/50">({hints}/3)</span>}</button>
                <button type="button" onClick={() => { setResult(assess(pick ?? -1, why)); setDisagree(false); }} disabled={pick === null || !why.trim()} className={`${BTN} ml-auto`} style={{ background: ORANGE }}>Få Sofias bedømmelse</button>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
