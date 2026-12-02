"use client";

// Beskeder (Marco 2026-12-01): the community's "Direkte beskeder" tab. Same tab row as /community, then three cards:
// conversations (search + filter), the open conversation with a composer, and who you are talking to. No messages
// backend yet: example threads; sent messages live only in this page's state. The page itself never scrolls.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BellSlashIcon, DotsThreeIcon, LinkIcon, MagnifyingGlassIcon, PaperPlaneTiltIcon, PlusIcon, UserIcon, UsersThreeIcon } from "@phosphor-icons/react";
import { CARD, CommunityTabs, MfLogo, ORANGE } from "@/components/platform/community/Community";
import { COMMUNITY_ENABLED } from "@/lib/config/features";
import { Avatar, BOARD } from "@/components/platform/leaderboard/Leaderboard";

type Msg = { me: boolean; who?: string; text: string; time: string };
type Thread = { id: string; name: string; kind: "person" | "group" | "mindforward"; sub: string; time: string; unread: boolean; members?: number; msgs: Msg[] };

const THREADS: Thread[] = [
  { id: "t1", name: "Sofie Larsen", kind: "person", sub: "HR", time: "09:42", unread: true, msgs: [
    { me: false, text: "Hej Marco! Jeg så dit opslag om Claude Projects. Har du lyst til at vise mig, hvordan du har sat dit op?", time: "09:31" },
    { me: true, text: "Ja, selvfølgelig. Jeg har samlet vores skabeloner og tone-guide i ét projekt, så svarene rammer rigtigt første gang.", time: "09:38" },
    { me: false, text: "Det lyder smart. Har du 15 minutter i morgen formiddag?", time: "09:42" },
  ] },
  { id: "t2", name: "Study Group – AI", kind: "group", sub: "12 medlemmer", members: 12, time: "08:15", unread: true, msgs: [
    { me: false, who: "Daniel Madsen", text: "Ugens udfordring: lav en prompt, der opsummerer et langt møde-referat til 5 punkter.", time: "07:58" },
    { me: false, who: "Emma Christensen", text: "Min bedste indtil nu: bed om beslutninger, ansvarlige og deadlines hver for sig.", time: "08:10" },
    { me: false, who: "Andreas Jensen", text: "God idé. Jeg tilføjer \"skriv det, så en der ikke var med, forstår det\".", time: "08:15" },
  ] },
  { id: "t3", name: "Mindforward", kind: "mindforward", sub: "Nyt fra platformen", time: "I går", unread: false, msgs: [
    { me: false, text: "Nyt forløb er live: AI-automatisering, fra idé til virkelighed. Du finder det under Forløb.", time: "I går 10:00" },
  ] },
  { id: "t4", name: "Thomas Pedersen", kind: "person", sub: "Økonomi", time: "Fre", unread: false, msgs: [
    { me: false, text: "Tak for tippet om eksempler i prompten. Claude holder min tone meget bedre nu.", time: "Fre 14:20" },
    { me: true, text: "Fedt at høre! Del gerne din skabelon i communityet.", time: "Fre 14:31" },
  ] },
  { id: "t5", name: "Emma Christensen", kind: "person", sub: "Kundeservice", time: "Tor", unread: false, msgs: [
    { me: false, text: "Må jeg låne din mail-skabelon til klagesager?", time: "Tor 11:05" },
    { me: true, text: "Selvfølgelig, den ligger i Study Group-kanalen.", time: "Tor 11:12" },
  ] },
];
const FILTERS = ["Alle", "Ulæste", "Grupper"] as const;
const nf = new Intl.NumberFormat("da-DK");

function Face({ t, size }: { t: Thread; size: number }) {
  if (t.kind === "mindforward") return <MfLogo size={size} />;
  if (t.kind === "group") return <span className="grid shrink-0 place-items-center rounded-full bg-[var(--ink)] text-pf-white" style={{ width: size, height: size }}><UsersThreeIcon size={size * 0.5} /></span>;
  return <Avatar name={t.name} size={size} />;
}

export function Beskeder() {
  const [threads, setThreads] = useState(THREADS);
  const [sel, setSel] = useState(THREADS[0].id);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Alle");
  const [draft, setDraft] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const t = threads.find((x) => x.id === sel) ?? threads[0];
  const list = threads.filter((x) => (filter === "Alle" || (filter === "Ulæste" ? x.unread : x.kind === "group")) && (!q || `${x.name} ${x.msgs.at(-1)?.text}`.toLowerCase().includes(q.toLowerCase())));
  const person = BOARD.find((p) => p.name === t.name);

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [sel, t.msgs.length]);

  const open = (id: string) => { setSel(id); setThreads((ts) => ts.map((x) => (x.id === id ? { ...x, unread: false } : x))); };
  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setThreads((ts) => ts.map((x) => (x.id === t.id ? { ...x, time: "Nu", msgs: [...x.msgs, { me: true, text, time: "Nu" }] } : x)));
    setDraft("");
  };

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <h1 className="sr-only">Beskeder</h1>
      {COMMUNITY_ENABLED && <CommunityTabs active={3} action={<button type="button" onClick={() => document.getElementById("bk-search")?.focus()} className="ml-auto inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-pf-white shadow-[0_8px_18px_-8px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}><PlusIcon size={16} weight="bold" />Ny besked</button>} />}

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[330px_minmax(0,1fr)_300px]">
        {/* Conversations */}
        <aside className={`${CARD} flex min-h-0 flex-col p-4`}>
          <h2 className="text-[16px] font-bold">Samtaler</h2>
          <label className="relative mt-3 block">
            <span className="sr-only">Søg i beskeder</span>
            <MagnifyingGlassIcon size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-heading/50" />
            <input id="bk-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Søg i beskeder …" className="h-10 w-full rounded-[12px] border border-[var(--pf-ebe4e0)] bg-[#faf7f5] pl-10 pr-3 text-[13.5px] outline-none placeholder:text-heading/45 focus:border-[#FF7A2F]" />
          </label>
          <div className="mt-3 flex gap-1.5">
            {FILTERS.map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={`inline-flex h-8 items-center rounded-full border px-3.5 text-[12.5px] font-semibold transition ${filter === f ? "border-transparent bg-[#ffe9da] text-[#d9541e]" : "border-[var(--pf-ebe4e0)] hover:bg-[#faf7f5]"}`}>{f}</button>
            ))}
          </div>
          <ul className="-mx-2 mt-2 min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
            {list.map((x) => (
              <li key={x.id}>
                <button type="button" onClick={() => open(x.id)} className={`flex w-full items-center gap-3 rounded-[14px] p-2.5 text-left transition ${x.id === t.id ? "bg-[#fff1e6]" : "hover:bg-[#faf7f5]"}`}>
                  <Face t={x} size={42} />
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="flex items-baseline justify-between gap-2"><b className="truncate text-[14px] font-bold">{x.name}</b><small className="shrink-0 text-[11.5px] text-heading/50">{x.time}</small></span>
                    <span className="mt-1 flex items-center gap-2"><span className={`truncate text-[12.5px] ${x.unread ? "font-semibold text-heading" : "text-heading/55"}`}>{x.msgs.at(-1)?.me ? "Dig: " : ""}{x.msgs.at(-1)?.text}</span>{x.unread && <i className="size-2 shrink-0 rounded-full" style={{ background: ORANGE }} />}</span>
                  </span>
                </button>
              </li>
            ))}
            {list.length === 0 && <li className="px-2.5 py-6 text-center text-[13px] text-heading/55">Ingen samtaler matcher.</li>}
          </ul>
        </aside>

        {/* Conversation */}
        <section className={`${CARD} flex min-h-0 flex-col overflow-hidden`}>
          <header className="flex items-center gap-3 border-b border-[#f3eeeb] px-5 py-3.5">
            <Face t={t} size={42} />
            <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[15.5px] font-bold">{t.name}</b><span className="text-[12.5px] text-heading/55">{t.sub}</span></span>
            <button type="button" aria-label="Flere handlinger" className="grid size-9 place-items-center rounded-full hover:bg-[#f7f2ee]"><DotsThreeIcon size={22} weight="bold" /></button>
          </header>
          <div ref={box} className="min-h-0 flex-1 overflow-y-auto px-6 py-5 [scrollbar-width:none]">
            <p className="mb-4 text-center text-[11.5px] font-semibold uppercase tracking-[0.06em] text-heading/40">I dag</p>
            <div className="flex flex-col gap-3">
              {t.msgs.map((m, i) => (
                <div key={i} className={`flex items-end gap-2.5 ${m.me ? "flex-row-reverse" : ""}`}>
                  {m.me ? <Avatar name="Marco Nielsen" size={30} /> : t.kind === "group" ? <Avatar name={m.who ?? ""} size={30} /> : <Face t={t} size={30} />}
                  <div className={`flex max-w-[70%] flex-col ${m.me ? "items-end" : "items-start"}`}>
                    {m.who && <span className="mb-1 px-1 text-[11.5px] font-semibold text-heading/60">{m.who}</span>}
                    <p className={`whitespace-pre-line rounded-[18px] px-4 py-2.5 text-[14px] leading-[1.5] ${m.me ? "rounded-br-[6px] text-pf-white" : "rounded-bl-[6px] bg-[#f7f2ee]"}`} style={m.me ? { background: ORANGE } : undefined}>{m.text}</p>
                    <small className="mt-1 px-1 text-[11px] text-heading/45">{m.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4 pt-2">
            <div className="flex items-center gap-2 rounded-[16px] border border-[var(--pf-ebe4e0)] bg-pf-white p-1.5 pl-2 shadow-[0_6px_18px_-12px_rgba(32,22,19,.35)]">
              <button type="button" aria-label="Vedhæft" className="grid size-9 place-items-center rounded-full border border-[var(--pf-ebe4e0)] hover:bg-[#faf7f5]"><PlusIcon size={16} /></button>
              <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder={`Skriv til ${t.kind === "person" ? t.name.split(" ")[0] : t.name} …`} className="h-10 min-w-0 flex-1 bg-transparent px-2 text-[14px] outline-none placeholder:text-heading/45" />
              <button type="button" onClick={send} disabled={!draft.trim()} aria-label="Send" className="grid size-10 place-items-center rounded-full text-pf-white transition disabled:opacity-50" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={18} weight="fill" /></button>
            </div>
          </div>
        </section>

        {/* Who you are talking to */}
        <aside className={`${CARD} flex min-h-0 flex-col items-center overflow-y-auto p-5 text-center [scrollbar-width:none]`}>
          {t.kind === "person" ? <Avatar name={t.name} size={88} ring="#FF7A2F" /> : <Face t={t} size={88} />}
          <b className="mt-4 text-[18px] font-extrabold tracking-[-0.01em]">{t.name}</b>
          <span className="text-[13px] text-heading/55">{t.sub}</span>
          {person && (
            <div className="mt-4 grid w-full grid-cols-2 gap-2">
              <span className="rounded-[12px] bg-[#faf7f5] py-2.5"><b className="block bg-clip-text text-[16px] font-extrabold text-transparent" style={{ backgroundImage: ORANGE }}>{nf.format(person.points)}</b><span className="text-[11.5px] text-heading/55">point</span></span>
              <span className="rounded-[12px] bg-[#faf7f5] py-2.5"><b className="block text-[16px] font-extrabold">{person.done}</b><span className="text-[11.5px] text-heading/55">forløb gennemført</span></span>
            </div>
          )}
          <div className="mt-4 flex w-full flex-col gap-2">
            <Link href={t.kind === "person" ? "/leaderboard" : "/community"} className="inline-flex h-10 items-center justify-center gap-2 rounded-[12px] border border-[var(--pf-ebe4e0)] text-[13.5px] font-semibold hover:bg-[#faf7f5]"><UserIcon size={17} />{t.kind === "person" ? "Se på leaderboard" : "Åbn i community"}</Link>
            <button type="button" className="inline-flex h-10 items-center justify-center gap-2 rounded-[12px] border border-[var(--pf-ebe4e0)] text-[13.5px] font-semibold hover:bg-[#faf7f5]"><BellSlashIcon size={17} />Slå lyd fra</button>
          </div>
          <div className="mt-5 w-full border-t border-[#f3eeeb] pt-4 text-left">
            <h3 className="text-[14px] font-bold">Fælles netværk</h3>
            <div className="mt-2 flex items-center gap-2.5"><span className="grid size-8 place-items-center rounded-full bg-[var(--ink)] text-pf-white"><UsersThreeIcon size={16} /></span><span className="leading-tight"><b className="block text-[13px] font-bold">Study Group – AI</b><span className="text-[11.5px] text-heading/55">12 medlemmer</span></span></div>
            <h3 className="mt-4 text-[14px] font-bold">Delte links</h3>
            <a href="#" onClick={(e) => e.preventDefault()} className="mt-2 flex items-center gap-2.5 rounded-[12px] border border-[var(--pf-ebe4e0)] p-2.5 hover:bg-[#faf7f5]"><LinkIcon size={17} className="text-[#FF7A2F]" /><span className="min-w-0 leading-tight"><b className="block truncate text-[13px] font-bold">3 AI-workflows til hverdagen</b><span className="text-[11.5px] text-heading/55">Skabelon · Guide</span></span></a>
          </div>
        </aside>
      </div>
    </div>
  );
}
