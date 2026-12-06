"use client";

// Chat card on the dashboard (Marco 2026-12-06, from his reference): dark card with a big headline and a line, Sofia
// standing on the right (was Miwa), and a glass input bar at the bottom with + and send. Sending opens the Spørg Miwa panel with the question
// (MiwaPanel listens for "mf-miwa"); + shows a few ready questions. No AI yet: Miwa answers with example replies.
import Image from "next/image";
import { useState } from "react";
import { ArrowUpIcon, PlusIcon } from "@phosphor-icons/react";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const SUGGEST = ["Hvordan skriver jeg en god prompt?", "Hvad må jeg indsætte i AI?", "Lav en quiz om det, jeg har lært"];

export function MiwaKort() {
  const [draft, setDraft] = useState("");
  const [ideas, setIdeas] = useState(false);
  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    window.dispatchEvent(new CustomEvent("mf-miwa", { detail: text }));
    setDraft("");
    setIdeas(false);
  };

  return (
    <section aria-label="Mød Sofia" className="relative flex h-full min-h-[150px] flex-col overflow-hidden rounded-[22px] bg-[#1a0f0c] p-[clamp(18px,2.6vh,28px)] text-white">
      <Image src="/img/hero-bg-glow.webp" alt="" fill sizes="700px" className="object-cover object-[30%_50%] -scale-x-100" />
      <Image src="/img/sofia-hero-cut.png" alt="" width={574} height={640} className="pointer-events-none absolute bottom-0 right-[3%] h-[96%] w-auto select-none drop-shadow-[0_10px_30px_rgba(0,0,0,.45)]" />
      <div className="relative max-w-[66%]">
        <h2 className="text-[clamp(22px,3.4vh,32px)] font-extrabold leading-[1.08] tracking-[-0.025em]" style={{ color: "#fff" }}>Mød Sofia, din læringsmakker</h2>
        <p className="mt-1.5 text-[clamp(13px,1.8vh,15.5px)] leading-snug text-white/80">Spørg om alt i dine kurser, prompts eller AI i dit arbejde.</p>
      </div>

      <div className="relative mt-auto mr-[clamp(130px,30%,230px)] pt-3">
        {ideas && (
          <div className="absolute bottom-[calc(100%-4px)] left-0 z-10 flex flex-col items-start gap-1.5 pb-2">
            {SUGGEST.map((s) => <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-white/15 bg-[#1a0f0c]/80 px-3.5 py-1.5 text-left text-[13px] font-medium text-white backdrop-blur-md hover:bg-[#1a0f0c]">{s}</button>)}
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); ask(draft); }} className="flex h-[52px] items-center gap-2 rounded-[16px] border border-white/15 bg-white/10 pl-2 pr-2 backdrop-blur-md focus-within:border-white/30">
          <button type="button" onClick={() => setIdeas((o) => !o)} aria-expanded={ideas} aria-label="Forslag til spørgsmål" className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-white text-[#141416] transition hover:bg-white/90"><PlusIcon size={16} weight="bold" className={`transition-transform ${ideas ? "rotate-45" : ""}`} /></button>
          <label htmlFor="miwa-kort" className="sr-only">Skriv til Sofia</label>
          <input id="miwa-kort" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Skriv dit spørgsmål her …" className="min-w-0 flex-1 bg-transparent px-1 text-[14px] text-white outline-none placeholder:text-white/55" />
          <button type="submit" aria-label="Send" disabled={!draft.trim()} className="grid size-9 shrink-0 place-items-center rounded-[10px] text-white transition disabled:opacity-45" style={{ background: ORANGE }}><ArrowUpIcon size={16} weight="bold" /></button>
        </form>
      </div>
    </section>
  );
}
