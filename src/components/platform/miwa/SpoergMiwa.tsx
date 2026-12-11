"use client";

// Spørg Miwa (Marco 2026-11-30, his own design; 2026-12-01: one big chat card, no banner or help cards): the
// conversation with a learning-plan card and the composer at the bottom. Right: what Miwa does, popular actions
// and recent conversations. No AI backend yet: replies come from the example answers. Only the chat scrolls.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRightIcon, CalendarBlankIcon, ChatCircleIcon, CheckIcon, CopyIcon, DotsThreeIcon, MicrophoneIcon, PaperPlaneTiltIcon,
  PlusIcon, StopIcon, ThumbsDownIcon, ThumbsUpIcon,
} from "@phosphor-icons/react";
import { answer } from "@/components/platform/oversigt/MiniMiwa";
import { Avatar, ME } from "@/components/platform/leaderboard/Leaderboard";
import { recordClientEvent } from "@/app/(learner)/gamification-actions";
import { gamification } from "@/components/platform/gamification/store";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";

const PROMISES = ["Få svar på spørgsmål, døgnet rundt", "Hjælp til forløb, opgaver og øvelser", "Personlige læringsplaner", "Forklaringer i et enkelt sprog"];
const ACTIONS = ["Opsummér et modul", "Lav en quiz", "Forklar et begreb", "Giv eksempler", "Lav en læringsplan"];
const WEEKS = [
  ["Uge 1 – Fundamentet", "Lær de vigtigste funktioner og skriv bedre prompts."],
  ["Uge 2 – Effektivitet i hverdagen", "Brug Claude til research, skrivning og planlægning."],
  ["Uge 3 – Avancerede workflows", "Automatiser opgaver og kombinér med andre værktøjer."],
  ["Uge 4 – Dit eget system", "Byg dine faste workflows og skab resultater i dit arbejde."],
];

type Msg = { from: "miwa" | "me"; text: string; plan?: boolean; follow?: string };
type Chat = { id: number; title: string; msgs: Msg[] };
const CHATS: Chat[] = [
  { id: 1, title: "Læringsplan: Claude", msgs: [
    { from: "me", text: "Kan du lave en læringsplan, så jeg bliver bedre til at bruge Claude i mit arbejde?" },
    { from: "miwa", text: "Klart! Her er en personlig 4-ugers læringsplan, der gør dig markant bedre til at bruge Claude i dit arbejde:", plan: true, follow: "Skal jeg gøre planen mere specifik for din branche eller dine arbejdsopgaver?" },
  ] },
  { id: 2, title: "Forklaring af AI-agenter", msgs: [
    { from: "me", text: "Hvad er en AI-agent?" },
    { from: "miwa", text: "En AI-agent er en AI, der selv kan tage flere skridt for at løse en opgave: den planlægger, bruger værktøjer og tjekker sit eget arbejde. Vil du se et eksempel fra din hverdag?" },
  ] },
  { id: 3, title: "Ideer til automatisering", msgs: [
    { from: "me", text: "Har du ideer til, hvad jeg kan automatisere?" },
    { from: "miwa", text: "Start med det, du gør hver uge: mødereferater, svar på faste mails og ugerapporter. Fortæl mig, hvad der fylder mest, så laver vi en plan." },
  ] },
];
type Rec = { lang: string; interimResults: boolean; start(): void; stop(): void; onend: () => void; onresult: (e: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void };

function MiwaFace({ size }: { size: number }) {
  return (
    // No frame around Miwa (Marco 2026-12-01).
    <span className="grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <Image src="/img/chat-robot.webp" alt="" width={size} height={size} className="h-full w-auto object-contain" />
    </span>
  );
}

// Target with an arrow on top of a staircase, drawn in our orange.
function PlanArt() {
  return (
    <svg aria-hidden viewBox="0 0 170 150" className="h-[140px] w-[158px] shrink-0">
      <defs>
        <linearGradient id="mw-o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset=".5" stopColor="#FF7A2F" /><stop offset="1" stopColor="#EC333B" /></linearGradient>
        <linearGradient id="mw-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset="1" stopColor="#FF7A2F" /></linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => {
        const x = 14 + i * 28, y = 140 - (i + 1) * 17;
        return (
          <g key={i}>
            <rect x={x} y={y} width={156 - x} height={17} fill="url(#mw-s)" opacity={0.55 + i * 0.12} />
            <rect x={x} y={y} width={156 - x} height={3} fill="#fff" opacity=".5" />
          </g>
        );
      })}
      <g transform="translate(126 38)">
        <circle r="30" fill="url(#mw-o)" />
        <circle r="21" fill="#fff" />
        <circle r="13" fill="url(#mw-o)" />
        <circle r="5" fill="#fff" />
      </g>
      <path d="M127 37 L158 8" stroke="#201613" strokeWidth="3" strokeLinecap="round" />
      <path d="M151 6 L165 2 L161 16 Z" fill="url(#mw-o)" />
    </svg>
  );
}

function Plan() {
  return (
    <div className={`${CARD} mt-2.5 flex items-center gap-4 px-4 py-3.5 pr-5`}>
      <div className="min-w-0 flex-1">
        <b className="flex items-center gap-2.5 text-[15px] font-semibold"><CalendarBlankIcon size={20} />4-ugers læringsplan: Claude i praksis</b>
        <ol className="mt-2.5 space-y-1.5">
          {WEEKS.map(([t, d], i) => (
            <li key={t} className="flex items-center gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full text-[12.5px] font-bold text-pf-white" style={{ background: ORANGE }}>{i + 1}</span>
              <span className="leading-tight"><b className="block text-[14px] font-semibold">{t}</b><span className="text-[13px] text-heading/70">{d}</span></span>
            </li>
          ))}
        </ol>
      </div>
      <PlanArt />
    </div>
  );
}

export function SpoergMiwa() {
  const [chats, setChats] = useState(CHATS);
  const [active, setActive] = useState(1);
  const [draft, setDraft] = useState("");
  const [listening, setListening] = useState(false);
  const rec = useRef<Rec | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const grew = useRef(false);
  const chat = chats.find((c) => c.id === active) ?? chats[0];

  // Scroll to the newest message, but not on first load (the conversation is read from the top).
  useEffect(() => {
    if (!grew.current) return;
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [chat.msgs.length]);

  function send(q: string) {
    const text = q.trim();
    if (!text) return;
    grew.current = true;
    setChats((cs) => cs.map((c) => (c.id === chat.id ? { ...c, msgs: [...c.msgs, { from: "me", text }, { from: "miwa", text: answer(text) }] } : c)));
    setDraft("");
    // Gamification v1: "Hej Miwa" and "Spørgelysten" count questions to the tutor.
    void recordClientEvent({ type: "TUTOR_QUESTION" }).then((r) => r.ok && gamification.announce(r.gamification));
  }
  function open(id: number) {
    grew.current = false;
    setActive(id);
    list.current?.scrollTo({ top: 0 });
  }
  function mic() {
    if (listening) { rec.current?.stop(); setListening(false); return; }
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) return;
    const r = new SR();
    r.lang = "da-DK"; r.interimResults = true;
    r.onresult = (e) => { const t = Array.from(e.results).map((x) => x[0].transcript).join(""); setDraft(t); if (e.results[e.results.length - 1].isFinal) send(t); };
    r.onend = () => setListening(false);
    rec.current = r; r.start(); setListening(true);
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-4 text-heading lg:-mb-6 lg:grid-rows-[minmax(0,1fr)] lg:h-[calc(100svh-5rem)]">
      <h1 className="sr-only">Spørg Miwa</h1>
      {/* The chat is one big card from the top to the bottom (Marco 2026-12-01: banner and the four help cards removed). */}
      <div className={`${CARD} flex min-h-0 flex-col overflow-hidden`}>
        {/* Miwa says hello at the top of the chat (Marco 2026-12-01). */}
        <header className="flex shrink-0 items-center gap-3.5 border-b border-[#f0f0f2] px-6 py-4">
          <MiwaFace size={48} />
          <div className="leading-tight">
            <p className="text-[18px] font-semibold tracking-[-0.01em]">Hej {ME.split(" ")[0]}!</p>
            <p className="mt-0.5 text-[14px] text-heading/65">Hvordan kan jeg hjælpe dig i dag?</p>
          </div>
        </header>

        {/* Conversation */}
        <div ref={list} className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]" aria-live="polite">
          <div className="flex flex-col gap-3.5 px-6 py-6">
            {chat.msgs.map((m, i) => m.from === "me" ? (
              <div key={i} className="flex items-start justify-end gap-3">
                <p className="max-w-[70%] rounded-[10px] bg-[#f4f4f6] px-5 py-3 text-[14.5px] leading-relaxed">{m.text}</p>
                <Avatar name={ME} size={42} />
              </div>
            ) : (
              <div key={i} className="flex items-start gap-3">
                <MiwaFace size={42} />
                <div className="min-w-0 max-w-[90%] flex-1">
                  <p className="inline-block rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-5 py-3 text-[14.5px] leading-relaxed">{m.text}</p>
                  {m.plan && <Plan />}
                  <div className="mt-2 flex items-center gap-1 text-heading/60">
                    {m.follow && <p className="mr-auto px-1 text-[14.5px] text-heading">{m.follow}</p>}
                    {[[ThumbsUpIcon, "Godt svar"], [ThumbsDownIcon, "Dårligt svar"], [CopyIcon, "Kopiér"], [DotsThreeIcon, "Flere handlinger"]].map(([I, l]) => { const Icon = I as typeof CopyIcon; return <button key={l as string} type="button" aria-label={l as string} className="grid size-8 place-items-center rounded-full hover:bg-pf-white hover:text-heading"><Icon size={18} weight={Icon === DotsThreeIcon ? "bold" : "regular"} /></button>; })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Composer */}
        <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className="m-4 mt-0 flex h-[64px] shrink-0 items-center gap-2 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3 shadow-[0_10px_24px_-18px_rgba(32,22,19,.4)] focus-within:border-[#141416]/35">
          <button type="button" aria-label="Vedhæft" className="grid size-10 place-items-center rounded-full border border-[var(--pf-ebe4e0)] hover:bg-[#f7f7f8]"><PlusIcon size={18} /></button>
          <label htmlFor="miwa-draft" className="sr-only">Skriv til Miwa</label>
          <input id="miwa-draft" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={listening ? "Miwa lytter …" : "Skriv dit spørgsmål her …"} className="h-full min-w-0 flex-1 bg-transparent px-2 text-[15px] outline-none placeholder:text-heading/45" />
          <button type="button" onClick={mic} aria-label={listening ? "Stop optagelse" : "Tal med Miwa"} aria-pressed={listening} className="grid size-10 place-items-center rounded-full hover:bg-[#f7f7f8]">{listening ? <StopIcon size={20} weight="fill" className="text-[#EC333B]" /> : <MicrophoneIcon size={21} />}</button>
          <button type="submit" aria-label="Send" className="grid size-11 place-items-center rounded-full text-pf-white shadow-[0_8px_18px_-8px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={19} weight="fill" /></button>
        </form>
      </div>

      {/* Right */}
      <aside className="flex min-h-0 flex-col gap-3.5 overflow-y-auto [scrollbar-width:none]">
        <div className={`${CARD} shrink-0 p-4`}>
          <h2 className="flex items-center gap-3 text-[17px] font-bold tracking-[-0.01em]"><MiwaFace size={40} />Din AI-læringspartner</h2>
          <ul className="mt-3 space-y-2">
            {PROMISES.map((t) => <li key={t} className="flex items-center gap-2.5 text-[13.5px]"><CheckIcon size={16} weight="bold" className="shrink-0 text-heading" />{t}</li>)}
          </ul>
        </div>

        <div className={`${CARD} shrink-0 p-4`}>
          <h2 className="text-[16px] font-bold">Populære handlinger</h2>
          <ul className="mt-2.5 space-y-2">
            {ACTIONS.map((t) => (
              <li key={t}>
                <button type="button" onClick={() => send(t)} className="flex h-[46px] w-full items-center rounded-[10px] border border-[var(--pf-ebe4e0)] px-4 text-left text-[14px] font-medium transition hover:bg-[#f7f7f8]">{t}</button>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${CARD} flex-1 shrink-0 p-4`}>
          <div className="flex items-center justify-between"><h2 className="text-[16px] font-bold">Dine seneste samtaler</h2><button type="button" className="inline-flex items-center gap-1 text-[12.5px] font-semibold hover:underline">Se alle<ArrowRightIcon size={12} weight="bold" /></button></div>
          <ul className="mt-2 space-y-0.5">
            {chats.map((c) => (
              <li key={c.id} className={`flex items-center gap-1 rounded-[10px] ${c.id === chat.id ? "bg-[#fff4ec]" : "hover:bg-[#f7f7f8]"}`}>
                <button type="button" onClick={() => open(c.id)} aria-current={c.id === chat.id ? "true" : undefined} className="flex h-10 min-w-0 flex-1 items-center gap-3 px-2 text-left text-[13.5px]"><ChatCircleIcon size={19} className="shrink-0" /><span className="truncate">{c.title}</span></button>
                <button type="button" aria-label="Flere handlinger" className="grid size-8 place-items-center rounded-full text-heading/60 hover:text-heading"><DotsThreeIcon size={18} weight="bold" /></button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
