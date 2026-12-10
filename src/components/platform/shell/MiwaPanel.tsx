"use client";

// Spørg Miwa as a chat you can open from every page (Marco 2026-12-02: "en chatbot man kan åbne alle steder fra, men
// ikke nede i hjørnet"): a button in the top bar opens a panel that slides in from the right over the page you are on.
// Esc or the cross closes it; the conversation stays while you move around. No AI yet: example answers.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PaperPlaneTiltIcon, XIcon } from "@phosphor-icons/react";
import { answer } from "@/components/platform/oversigt/MiniMiwa";
import { recordClientEvent } from "@/app/(learner)/gamification-actions";
import { gamification } from "@/components/platform/gamification/store";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const SUGGEST = ["Hvordan skriver jeg en god prompt?", "Hvad må jeg indsætte i AI?", "Lav en quiz om det, jeg har lært"];
type Msg = { from: "me" | "miwa"; text: string };

export function MiwaButton() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  const send = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setMsgs((m) => [...m, { from: "me", text }, { from: "miwa", text: answer(text) }]);
    setDraft("");
    // Gamification v1: "Hej Miwa" and "Spørgelysten" count questions to the tutor.
    void recordClientEvent({ type: "TUTOR_QUESTION" }).then((r) => r.ok && gamification.announce(r.gamification));
  };

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [msgs.length]);
  // Other parts of the platform can open Miwa (e.g. the dashboard): window.dispatchEvent(new Event("mf-miwa")).
  useEffect(() => {
    // An event with a question as detail (the dashboard chat card) also asks it right away.
    const o = (e: Event) => { setOpen(true); const q = (e as CustomEvent<unknown>).detail; if (typeof q === "string" && q.trim()) send(q); };
    const c = () => setOpen(false);
    window.addEventListener("mf-miwa", o); window.addEventListener("mf-miwa-close", c);
    return () => { window.removeEventListener("mf-miwa", o); window.removeEventListener("mf-miwa-close", c); };
  }, []);


  return (
    <>
      <button type="button" data-tour="miwa" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="miwa-panel" aria-label="Spørg Miwa" title="Spørg Miwa" className={`grid size-10 place-items-center rounded-full transition ${open ? "bg-[#141416]/[0.08]" : "hover:bg-[#141416]/[0.06]"}`}>
        {/* Two AI sparkles in the platform's orange gradient (Marco 2026-12-10). */}
        <svg viewBox="0 0 24 24" className="size-[26px]" aria-hidden>
          <defs><linearGradient id="aiStars" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset=".5" stopColor="#FF7A2F" /><stop offset="1" stopColor="#EC333B" /></linearGradient></defs>
          <path fill="url(#aiStars)" d="M10 3.5c.5 3.9 2.6 6 6.5 6.5-3.9.5-6 2.6-6.5 6.5-.5-3.9-2.6-6-6.5-6.5 3.9-.5 6-2.6 6.5-6.5Z" />
          <path fill="url(#aiStars)" d="M18 13.5c.3 2.2 1.3 3.2 3.5 3.5-2.2.3-3.2 1.3-3.5 3.5-.3-2.2-1.3-3.2-3.5-3.5 2.2-.3 3.2-1.3 3.5-3.5Z" />
        </svg>
      </button>

      {/* Panel from the right, under the top bar */}
      <div className={`fixed inset-0 top-[72px] z-[60] transition ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open} inert={!open}>
        <button type="button" tabIndex={-1} aria-label="Luk Miwa" onClick={() => setOpen(false)} className={`absolute inset-0 bg-[#1a0f0c]/25 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`} />
        <aside id="miwa-panel" aria-label="Spørg Miwa" className={`absolute inset-y-0 right-0 flex w-[420px] max-w-full flex-col bg-pf-white text-[#141416] shadow-[-24px_0_48px_-20px_rgba(32,22,19,.45)] transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)] ${open ? "translate-x-0" : "translate-x-full"}`}>
          <header className="flex shrink-0 items-center gap-3 border-b border-[#f0f0f2] px-5 py-4">
            <span className="grid size-11 place-items-center rounded-full bg-[#fff1e6]"><Image src="/img/miwa-star.webp" alt="" width={40} height={40} className="h-9 w-auto" /></span>
            <span className="min-w-0 flex-1 leading-tight"><b className="block text-[16px] font-semibold">Miwa</b><span className="text-[12.5px] text-[#141416]/55">Din AI-hjælper · svarer med det samme</span></span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Luk" className="grid size-9 place-items-center rounded-full hover:bg-[#f0f0f2]"><XIcon size={17} weight="bold" /></button>
          </header>
          <div ref={box} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-5 [scrollbar-width:none]" aria-live="polite">
            <p className="max-w-[85%] rounded-[16px] rounded-bl-[6px] bg-[#f4f4f5] px-4 py-2.5 text-[14px] leading-relaxed">Hej! Jeg er Miwa. Spørg mig om alt, der har med AI i dit arbejde at gøre.</p>
            {msgs.length === 0 && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {SUGGEST.map((s) => <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-[#e6e6e9] px-3.5 py-1.5 text-left text-[13px] font-medium hover:bg-[#f7f7f8]">{s}</button>)}
              </div>
            )}
            {msgs.map((m, i) => m.from === "me"
              ? <div key={i} className="flex justify-end"><p className="max-w-[85%] rounded-[16px] rounded-br-[6px] px-4 py-2.5 text-[14px] leading-relaxed text-white" style={{ background: ORANGE }}>{m.text}</p></div>
              : <p key={i} className="max-w-[85%] whitespace-pre-line rounded-[16px] rounded-bl-[6px] bg-[#f4f4f5] px-4 py-2.5 text-[14px] leading-relaxed">{m.text}</p>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className="shrink-0 border-t border-[#f0f0f2] p-4">
            <div className="flex items-end gap-2 rounded-[16px] border border-[#e6e6e9] p-1.5 pl-3 focus-within:border-[#FF7A2F]">
              <label htmlFor="miwa-draft-panel" className="sr-only">Skriv til Miwa</label>
              <textarea ref={input} id="miwa-draft-panel" rows={1} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(draft); } }} placeholder="Spørg Miwa om alt …" className="max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2 text-[14px] outline-none placeholder:text-[#141416]/45" />
              <button type="submit" aria-label="Send" disabled={!draft.trim()} className="grid size-10 shrink-0 place-items-center rounded-full text-white disabled:opacity-45" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={17} weight="fill" /></button>
            </div>
            <p className="mt-1.5 px-1 text-[11.5px] text-[#141416]/50">Skriv ikke personoplysninger eller fortrolige tal.</p>
          </form>
        </aside>
      </div>
    </>
  );
}
