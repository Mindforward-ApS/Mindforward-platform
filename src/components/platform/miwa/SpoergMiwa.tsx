"use client";

// Spørg Miwa (Marco 2026-11-30): a full chat page. Left: earlier conversations. Centre: an empty state with a big Miwa
// and four starting points, then the conversation; the text field with microphone sits at the bottom. No AI backend
// for Miwa yet: replies come from the same example answers as the dashboard card, marked "Eksempeldata".
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChatCircleDotsIcon, EnvelopeSimpleIcon, NotePencilIcon, PlusIcon, ShieldCheckIcon, UsersThreeIcon } from "@phosphor-icons/react";
import { answer, Composer } from "@/components/platform/oversigt/MiniMiwa";
import { Demo } from "@/components/platform/ui";

type Msg = { from: "miwa" | "me"; text: string };
type Chat = { id: number; title: string; msgs: Msg[] };

const STARTS = [
  { Icon: ChatCircleDotsIcon, t: "Skriv en bedre prompt", q: "Hvordan skriver jeg en god prompt?" },
  { Icon: EnvelopeSimpleIcon, t: "Hjælp mig med en mail", q: "Kan du hjælpe mig med en mail til en kunde?" },
  { Icon: UsersThreeIcon, t: "Lav et mødereferat", q: "Kan du lave et referat af mit møde?" },
  { Icon: ShieldCheckIcon, t: "Hvad må jeg dele med AI?", q: "Hvilke data må jeg dele med en AI?" },
];
const HISTORY: Chat[] = [
  { id: 1, title: "Mail til ny kunde", msgs: [{ from: "me", text: "Kan du hjælpe mig med en mail til en ny kunde?" }, { from: "miwa", text: answer("mail") }] },
  { id: 2, title: "Hvad er AI-forordningen?", msgs: [{ from: "me", text: "Hvad er AI-forordningen?" }, { from: "miwa", text: answer("forordning") }] },
  { id: 3, title: "Referat fra holdmøde", msgs: [{ from: "me", text: "Lav et referat af holdmødet" }, { from: "miwa", text: answer("møde") }] },
];
type Rec = { lang: string; interimResults: boolean; start(): void; stop(): void; onend: () => void; onresult: (e: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void };

export function SpoergMiwa() {
  const [chats, setChats] = useState<Chat[]>(HISTORY);
  const [active, setActive] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [listening, setListening] = useState(false);
  const rec = useRef<Rec | null>(null);
  const nextId = useRef(100);
  const list = useRef<HTMLDivElement>(null);
  const chat = chats.find((c) => c.id === active);
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }); }, [chat?.msgs.length]);

  function send(q: string) {
    const text = q.trim();
    if (!text) return;
    const reply: Msg[] = [{ from: "me", text }, { from: "miwa", text: answer(text) }];
    if (chat) setChats((cs) => cs.map((c) => (c.id === chat.id ? { ...c, msgs: [...c.msgs, ...reply] } : c)));
    else { const id = nextId.current++; setChats((cs) => [{ id, title: text.slice(0, 40), msgs: reply }, ...cs]); setActive(id); }
    setDraft("");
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

  const glow = "radial-gradient(70% 60% at 85% 0%, rgba(226,100,63,.4) 0%, rgba(226,100,63,0) 60%), linear-gradient(160deg, var(--pf-3a2722) 0%, var(--pf-201613) 70%)";

  return (
    <div className="grid gap-4 text-heading xl:h-[calc(100svh-6.6rem)] xl:grid-cols-[260px_minmax(0,1fr)]">
      {/* Conversations */}
      <aside className="flex min-h-0 flex-col rounded-[20px] bg-pf-white p-4">
        <button type="button" onClick={() => setActive(null)} className="flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--coral)] text-[14px] font-semibold text-pf-white transition hover:brightness-110"><PlusIcon size={15} weight="bold" />Ny samtale</button>
        <p className="mt-5 px-2 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-pf-muted">Tidligere samtaler</p>
        <ul className="mt-2 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
          {chats.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => setActive(c.id)} aria-current={c.id === active ? "true" : undefined} className={`flex w-full items-center gap-2.5 rounded-[12px] px-3 py-2.5 text-left text-[13px] transition ${c.id === active ? "bg-[var(--pf-f3eeeb)] font-semibold" : "hover:bg-[var(--pf-f7f2ee)]"}`}>
                <NotePencilIcon size={15} className="shrink-0 text-pf-muted" /><span className="truncate">{c.title}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-[12px] bg-[var(--pf-f7f2ee)] px-3 py-2.5 text-[11.5px] leading-snug text-pf-muted">Dine samtaler er private. Din arbejdsgiver kan ikke se dem.</p>
      </aside>

      {/* Chat */}
      <section className="flex min-h-[560px] min-w-0 flex-col overflow-hidden rounded-[20px] p-5 text-pf-white xl:min-h-0" style={{ background: glow }}>
        <div className="flex items-center gap-3">
          <Image src="/img/miwa-star.webp" alt="" width={40} height={44} className="h-10 w-auto" />
          <div className="flex-1 leading-tight"><b className="block text-[16px]">Miwa</b><span className="text-[12px] text-pf-white/55">Din personlige AI-assistent</span></div>
          <Demo dark />
        </div>

        <div ref={list} className="mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto" aria-live="polite">
          {chat ? (
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 py-2">
              {chat.msgs.map((m, i) => (
                <div key={i} className={`flex items-end gap-2 ${m.from === "me" ? "justify-end" : ""}`}>
                  {m.from === "miwa" && <Image src="/img/miwa-star.webp" alt="" width={28} height={30} className="h-7 w-auto shrink-0" />}
                  <p className={`max-w-[75%] rounded-[16px] px-4 py-2.5 text-[14px] leading-relaxed ${m.from === "me" ? "rounded-br-[4px] bg-[var(--coral)]" : "rounded-bl-[4px] bg-pf-white/10"}`}>{m.text}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="m-auto flex w-full max-w-2xl flex-col items-center py-4 text-center">
              <Image src="/img/miwa-star.webp" alt="Miwa" width={150} height={162} className="h-36 w-auto drop-shadow-[0_16px_28px_rgba(0,0,0,.4)]" />
              <h1 className="mt-4 text-[28px] font-bold tracking-[-0.02em] !text-pf-white">Hej Marco, hvad skal vi tage i dag?</h1>
              <p className="mt-1.5 text-[14px] text-pf-white/65">Spørg om alt, der har med AI på jobbet at gøre. Du kan også tale til mig.</p>
              <div className="mt-6 grid w-full gap-3 sm:grid-cols-2">
                {STARTS.map(({ Icon, t, q }) => (
                  <button key={t} type="button" onClick={() => send(q)} className="flex items-center gap-3 rounded-[16px] border border-pf-white/12 bg-pf-white/[0.06] px-4 py-3.5 text-left transition hover:border-pf-white/30 hover:bg-pf-white/10">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--coral)]/20 text-[#ffb27a]"><Icon size={17} weight="fill" /></span>
                    <span className="text-[13.5px] font-medium">{t}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mx-auto mt-4 w-full max-w-3xl"><Composer draft={draft} setDraft={setDraft} onSend={send} listening={listening} onMic={mic} dark /></div>
        <p className="mt-2 text-center text-[11px] text-pf-white/40">Miwa kan tage fejl. Tjek altid vigtige svar.</p>
      </section>
    </div>
  );
}
