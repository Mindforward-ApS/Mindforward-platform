"use client";

// Miwa at the bottom of the day panel (Marco 2026-11-30: "not strong enough"): a dark card with a big Miwa, a question,
// 2–3 ready-made suggestions from today's tasks, a text field with a microphone, and a full-height chat that opens over
// the panel once you start. No AI backend for Miwa yet: example replies picked by keywords, marked "Eksempeldata".
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpIcon, MicrophoneIcon, StopIcon, XIcon } from "@phosphor-icons/react";

const REPLIES: [string[], string][] = [
  [["forordning", "ansvarlig"], "AI-forordningen handler om at bruge AI ansvarligt: del ikke persondata, tjek altid svaret, og vær åben om, når du har brugt AI. Skal vi tage opgaven trin for trin?"],
  [["øvemiljø", "øv ", "øve"], "I øvemiljøet får du en rigtig opgave, og jeg giver feedback bagefter. 10 minutter er nok. Vil du starte med en mail til en kunde?"],
  [["holdmøde", "møde", "referat"], "Indsæt dine noter fra mødet, så laver jeg et kort referat med beslutninger og hvem der gør hvad."],
  [["prompt"], "En god prompt har en rolle, en opgave og et format. Prøv: “Du er min kommunikationsrådgiver. Skriv en kort mail til min chef i en venlig tone.”"],
  [["mail", "e-mail"], "Fortæl mig, hvem mailen er til, og hvad den skal sige, så laver jeg et udkast, du kan rette til."],
  [["data", "sikker", "persondata", "cpr"], "Del aldrig persondata eller kundedata med en AI, medmindre din arbejdsplads har godkendt værktøjet til det."],
  [["hej", "hejsa", "goddag", "godmorgen"], "Hej! Skal vi tage dagens vigtigste opgave sammen?"],
];
const FALLBACK = "Godt spørgsmål! Lige nu er jeg en demo, men prøv at spørge mig om dagens opgaver, prompts, mails eller møder.";
export const answer = (q: string) => REPLIES.find(([k]) => k.some((w) => q.toLowerCase().includes(w)))?.[1] ?? FALLBACK;

type Msg = { from: "miwa" | "me"; text: string };
type Rec = { lang: string; interimResults: boolean; start(): void; stop(): void; onend: () => void; onresult: (e: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void };

export function Composer({ draft, setDraft, onSend, listening, onMic, dark }: { draft: string; setDraft: (s: string) => void; onSend: (q: string) => void; listening: boolean; onMic: () => void; dark?: boolean }) {
  const id = useId();
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSend(draft); }} className={`flex h-11 shrink-0 items-center gap-1 rounded-full pl-4 pr-1 ${dark ? "bg-pf-white/10 focus-within:bg-pf-white/15" : "bg-pf-white"}`}>
      <label htmlFor={id} className="sr-only">Skriv til Miwa</label>
      <input id={id} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={listening ? "Miwa lytter …" : "Skriv eller tal med Miwa"} className="min-w-0 flex-1 bg-transparent text-[13px] text-pf-white outline-none placeholder:text-pf-white/45" />
      <button type="button" onClick={onMic} aria-pressed={listening} aria-label={listening ? "Stop" : "Tal med Miwa"} className={`grid size-9 shrink-0 place-items-center rounded-full transition ${listening ? "bg-pf-white text-[var(--coral)]" : "text-pf-white/75 hover:bg-pf-white/10 hover:text-pf-white"}`}>
        {listening ? <StopIcon size={14} weight="fill" /> : <MicrophoneIcon size={17} weight="fill" />}
      </button>
      <button type="submit" aria-label="Send" disabled={!draft.trim()} className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--coral)] text-pf-white transition hover:brightness-110 disabled:opacity-40"><ArrowUpIcon size={15} weight="bold" /></button>
    </form>
  );
}

export function MiniMiwa() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [listening, setListening] = useState(false);
  const rec = useRef<Rec | null>(null);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }); }, [msgs, open]);

  function send(q: string) {
    const text = q.trim();
    if (!text) return;
    setMsgs((m) => [...m, { from: "me", text }, { from: "miwa", text: answer(text) }]);
    setDraft("");
    setOpen(true);
  }
  function mic() {
    if (listening) { rec.current?.stop(); setListening(false); return; }
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) { setMsgs((m) => [...m, { from: "miwa", text: "Din browser kan ikke høre mig endnu. Prøv Chrome." }]); setOpen(true); return; }
    const r = new SR();
    r.lang = "da-DK"; r.interimResults = true;
    r.onresult = (e) => { const t = Array.from(e.results).map((x) => x[0].transcript).join(""); setDraft(t); if (e.results[e.results.length - 1].isFinal) send(t); };
    r.onend = () => setListening(false);
    rec.current = r; r.start(); setListening(true);
  }

  const glow = "radial-gradient(120% 80% at 85% 0%, rgba(226,100,63,.45) 0%, rgba(226,100,63,0) 60%), linear-gradient(160deg, var(--pf-3a2722) 0%, var(--pf-201613) 70%)";

  return (
    <>
      <section className="relative mt-7 flex min-h-[211px] flex-1 flex-col rounded-[18px] px-4 pb-4 pt-9 text-pf-white" style={{ background: glow }}>
        <Image src="/img/miwa-star.webp" alt="Miwa" width={68} height={74} className="absolute -top-8 left-4 h-[68px] w-auto drop-shadow-[0_8px_14px_rgba(0,0,0,.35)]" />
        <span className="absolute right-3 top-3 rounded-[4px] border border-dashed border-pf-white/25 px-1.5 py-px text-[10px] font-medium text-pf-white/55">Eksempeldata</span>
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--pf-ffb27a)]">Spørg Miwa</p>
        <h3 className="mt-1 text-[17px] font-semibold leading-snug tracking-[-0.01em] !text-pf-white">Hvad skal vi tage i dag?</h3>
        <div className="mt-auto"><Composer draft={draft} setDraft={setDraft} onSend={send} listening={listening} onMic={mic} dark /></div>
      </section>

      {/* The conversation opens over the whole panel once you start. */}
      {open && (
        <div role="dialog" aria-label="Samtale med Miwa" className="fixed inset-y-0 right-0 z-40 flex w-full max-w-[312px] flex-col px-4 pb-4 pt-5 text-pf-white shadow-[-12px_0_30px_rgba(0,0,0,.2)]" style={{ background: glow }}>
          <div className="flex items-center gap-2.5">
            <Image src="/img/miwa-star.webp" alt="" width={36} height={40} className="h-9 w-auto" />
            <div className="flex-1 leading-tight"><strong className="block text-[15px]">Miwa</strong><span className="text-[11px] text-pf-white/55">Din AI-assistent · eksempelsvar</span></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Luk samtalen" className="grid size-8 place-items-center rounded-full text-pf-white/70 hover:bg-pf-white/10 hover:text-pf-white"><XIcon size={16} weight="bold" /></button>
          </div>
          <div ref={list} className="mt-4 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-0.5" aria-live="polite">
            {msgs.map((m, i) => (
              <p key={i} className={`max-w-[88%] rounded-[14px] px-3 py-2 text-[13px] leading-snug ${m.from === "me" ? "self-end bg-[var(--coral)] text-pf-white" : "self-start bg-pf-white/10 text-pf-white"}`}>{m.text}</p>
            ))}
          </div>
          <div className="mt-3"><Composer draft={draft} setDraft={setDraft} onSend={send} listening={listening} onMic={mic} dark /></div>
        </div>
      )}
    </>
  );
}
