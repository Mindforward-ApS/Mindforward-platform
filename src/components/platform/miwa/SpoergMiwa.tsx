"use client";

// Spørg Miwa (Marco 2026-11-30, his own design): a brown banner with Miwa and a speech bubble, four ways Miwa can help,
// the conversation with a learning-plan card, and the composer at the bottom. Right: what Miwa does, popular actions
// and recent conversations. No AI backend yet: replies come from the example answers. Only the chat scrolls.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRightIcon, BookOpenIcon, CalendarBlankIcon, CaretRightIcon, ChatCircleIcon, CheckIcon, CheckSquareIcon, CodeIcon,
  CopyIcon, DotsThreeIcon, FileTextIcon, GraduationCapIcon, LightbulbIcon, LightningIcon, MicrophoneIcon,
  PaperPlaneTiltIcon, PlusIcon, StopIcon, TargetIcon, ThumbsDownIcon, ThumbsUpIcon,
} from "@phosphor-icons/react";
import { answer } from "@/components/platform/oversigt/MiniMiwa";
import { Avatar, ME } from "@/components/platform/leaderboard/Leaderboard";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BROWN = "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";

const HELP = [
  { Icon: GraduationCapIcon, t: "Hjælp til et forløb", d: "Forklar begreber, øvelser eller moduler", q: "Kan du forklare det modul, jeg er i gang med?" },
  { Icon: LightningIcon, t: "Lær hurtigere", d: "Lav opsummeringer, quizzer eller flashcards", q: "Kan du lave en quiz om det, jeg har lært?" },
  { Icon: CodeIcon, t: "Praktisk hjælp", d: "Få trin-for-trin guides og eksempler", q: "Kan du give mig en trin-for-trin guide til en prompt?" },
  { Icon: TargetIcon, t: "Personlig plan", d: "Få anbefalinger og en læreplan til dine mål", q: "Kan du lave en læringsplan til mig?" },
];
const PROMISES = ["Få svar på spørgsmål, døgnet rundt", "Hjælp til forløb, opgaver og øvelser", "Personlige læringsplaner", "Forklaringer i et enkelt sprog"];
const ACTIONS = [
  { Icon: FileTextIcon, t: "Opsummér et modul" },
  { Icon: CheckSquareIcon, t: "Lav en quiz" },
  { Icon: BookOpenIcon, t: "Forklar et begreb" },
  { Icon: LightbulbIcon, t: "Giv eksempler" },
  { Icon: CalendarBlankIcon, t: "Lav en læringsplan" },
];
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
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#fff1e6] shadow-[0_0_0_2px_#fff,0_4px_10px_-4px_rgba(32,22,19,.35)]" style={{ width: size, height: size }}>
      <Image src="/img/miwa-star.webp" alt="" width={size} height={size} className="mt-[18%] h-[92%] w-auto" />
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
        <b className="flex items-center gap-2.5 text-[15px] font-bold"><CalendarBlankIcon size={20} />4-ugers læringsplan: Claude i praksis</b>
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
      <div className="flex min-h-0 flex-col gap-3.5">

        {/* Banner */}
        <section className="relative h-[164px] shrink-0 overflow-hidden rounded-[22px]" style={{ background: BROWN }}>
          <div aria-hidden className="absolute bottom-[-40px] left-[18%] size-[220px] rounded-full opacity-40 blur-2xl" style={{ background: ORANGE }} />
          <Image src="/img/miwa-star.webp" alt="Miwa" width={200} height={216} priority className="absolute -bottom-[38px] left-[21%] h-[192px] w-auto drop-shadow-[0_18px_30px_rgba(0,0,0,.45)]" />
          <div className="absolute left-[calc(21%+215px)] top-1/2 -translate-y-1/2 rounded-[20px] bg-pf-white px-6 py-4 shadow-[0_18px_40px_-18px_rgba(0,0,0,.6)]">
            <span aria-hidden className="absolute -left-2 bottom-5 size-5 rotate-45 rounded-[4px] bg-pf-white" />
            <p className="relative text-[18px] font-extrabold leading-snug">Hej!</p>
            <p className="relative mt-0.5 text-[17px] leading-snug">Hvordan kan jeg hjælpe dig<br />i dag?</p>
          </div>
        </section>

        {/* Ways Miwa can help */}
        <section className="grid shrink-0 grid-cols-4 gap-3">
          {HELP.map(({ Icon, t, d, q }) => (
            <button key={t} type="button" onClick={() => send(q)} className={`${CARD} flex h-[84px] items-start gap-3 rounded-[16px] p-4 text-left transition hover:-translate-y-px hover:shadow-[0_10px_24px_-16px_rgba(32,22,19,.4)]`}>
              <Icon size={28} weight="duotone" className="shrink-0 text-[#FF7A2F]" />
              <span className="min-w-0 leading-tight"><b className="block text-[14.5px] font-bold">{t}</b><span className="mt-1 block text-[12px] leading-snug text-heading/65">{d}</span></span>
            </button>
          ))}
        </section>

        {/* Conversation */}
        <div ref={list} className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]" aria-live="polite">
          <div className="flex flex-col gap-3.5 py-1 pr-1">
            {chat.msgs.map((m, i) => m.from === "me" ? (
              <div key={i} className="flex items-start justify-end gap-3">
                <p className="max-w-[70%] rounded-[16px] bg-[#ffe9da] px-5 py-3 text-[14.5px] leading-relaxed">{m.text}</p>
                <Avatar name={ME} size={42} />
              </div>
            ) : (
              <div key={i} className="flex items-start gap-3">
                <MiwaFace size={42} />
                <div className="min-w-0 max-w-[90%] flex-1">
                  <p className="inline-block rounded-[16px] border border-[var(--pf-ebe4e0)] bg-pf-white px-5 py-3 text-[14.5px] leading-relaxed">{m.text}</p>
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
        <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className={`${CARD} flex h-[64px] shrink-0 items-center gap-2 px-3 shadow-[0_10px_24px_-18px_rgba(32,22,19,.4)] focus-within:border-[#FF7A2F]`}>
          <button type="button" aria-label="Vedhæft" className="grid size-10 place-items-center rounded-full border border-[var(--pf-ebe4e0)] hover:bg-[#faf7f5]"><PlusIcon size={18} /></button>
          <label htmlFor="miwa-draft" className="sr-only">Skriv til Miwa</label>
          <input id="miwa-draft" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={listening ? "Miwa lytter …" : "Skriv dit spørgsmål her …"} className="h-full min-w-0 flex-1 bg-transparent px-2 text-[15px] outline-none placeholder:text-heading/45" />
          <button type="button" onClick={mic} aria-label={listening ? "Stop optagelse" : "Tal med Miwa"} aria-pressed={listening} className="grid size-10 place-items-center rounded-full hover:bg-[#faf7f5]">{listening ? <StopIcon size={20} weight="fill" className="text-[#EC333B]" /> : <MicrophoneIcon size={21} />}</button>
          <button type="submit" aria-label="Send" className="grid size-11 place-items-center rounded-full text-pf-white shadow-[0_8px_18px_-8px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={19} weight="fill" /></button>
        </form>
      </div>

      {/* Right */}
      <aside className="flex min-h-0 flex-col gap-3.5 overflow-y-auto [scrollbar-width:none]">
        <div className={`${CARD} shrink-0 p-4`}>
          <h2 className="flex items-center gap-3 text-[17px] font-bold tracking-[-0.01em]"><MiwaFace size={40} />Din AI-læringspartner</h2>
          <ul className="mt-3 space-y-2">
            {PROMISES.map((t) => <li key={t} className="flex items-center gap-2.5 text-[13.5px]"><CheckIcon size={16} weight="bold" className="shrink-0 text-[#FF7A2F]" />{t}</li>)}
          </ul>
        </div>

        <div className={`${CARD} shrink-0 p-4`}>
          <h2 className="text-[16px] font-bold">Populære handlinger</h2>
          <ul className="mt-2.5 space-y-2">
            {ACTIONS.map(({ Icon, t }) => (
              <li key={t}>
                <button type="button" onClick={() => send(t)} className="flex h-[46px] w-full items-center gap-3 rounded-[12px] border border-[var(--pf-ebe4e0)] px-3 text-left text-[14px] font-medium transition hover:bg-[#faf7f5]">
                  <Icon size={22} weight="duotone" className="text-[#FF7A2F]" /><span className="flex-1">{t}</span><CaretRightIcon size={15} weight="bold" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${CARD} flex-1 shrink-0 p-4`}>
          <div className="flex items-center justify-between"><h2 className="text-[16px] font-bold">Dine seneste samtaler</h2><button type="button" className="inline-flex items-center gap-1 text-[12.5px] font-semibold hover:underline">Se alle<ArrowRightIcon size={12} weight="bold" /></button></div>
          <ul className="mt-2 space-y-0.5">
            {chats.map((c) => (
              <li key={c.id} className={`flex items-center gap-1 rounded-[10px] ${c.id === chat.id ? "bg-[#fff4ec]" : "hover:bg-[#faf7f5]"}`}>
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
