"use client";

// "Mød Sofia" on the dashboard (Marco 2026-12-06): dark card with the headline, Sofia waving on the right and a glass
// input bar at the bottom. Sofia answers right in the card, in the space between the headline and the input bar. She is
// a small helper: short questions, how far you are, and she sends you on to other pages with a button.
// No AI yet: replies are picked by keywords from the learner's own course data (example courses for now).
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ArrowUpIcon, PlusIcon } from "@phosphor-icons/react";
import { useVelkomst } from "./Velkomst";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const SUGGEST = ["Hvad skal jeg lave nu?", "Hvor langt er jeg?", "Åbn Playbook"];

export interface SofiaKontekst { course: string; done: number; total: number; nextTitle: string | null; nextHref: string; weekMinutes: number }
type Reply = { text: string; go?: { label: string; href: string } };
type Msg = { q: string; r: Reply | null };

const min = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} t ${m % 60} min` : `${m} min`);

// Pages Sofia can send you to, found by the words people use for them. Short answers + one button (Marco 2026-12-10:
// "kort tekst og en knap").
const PAGES: { words: string[]; label: string; href: string; text: string }[] = [
  { words: ["kurser", "kursus", "forløb"], label: "Kurser", href: "/forloeb", text: "Dine kurser ligger her." },
  { words: ["playbook", "prompt", "skabelon", "workflow"], label: "Playbook", href: "/playbook", text: "Færdige prompts ligger her." },
  { words: ["øvemiljø", "øve", "øv ", "sandkasse", "øvelse"], label: "Øvemiljø", href: "/sandkasse", text: "Prøv det af her." },
  { words: ["præstation", "badge", "point", "niveau", "streak", "stime"], label: "Præstationer", href: "/praestationer", text: "Dine point og badges." },
  { words: ["indstilling", "profil", "konto", "adgangskode"], label: "Indstillinger", href: "/konto", text: "Det finder du her." },
  { words: ["hjælp", "support", "fejl", "virker ikke"], label: "Hjælp", href: "/hjaelp", text: "Vi hjælper dig her." },
];

function reply(q: string, k: SofiaKontekst): Reply {
  const s = q.toLowerCase();
  const pct = Math.round((k.done / k.total) * 100);
  // Progress only means something with a next step (Marco 2026-12-10: "Du er 0% inde" is useless).
  if (/hvor langt|fremskridt|status|procent|hvordan går|hvad skal jeg/.test(s))
    return k.done === 0
      ? { text: "Du er klar til din første lektion.", go: { label: "Start", href: k.nextHref } }
      : { text: `${k.done} af ${k.total} lektioner klaret. ${pct >= 50 ? "Godt gået!" : "Godt i gang!"}`, go: { label: "Fortsæt", href: k.nextHref } };
  if (/næste|fortsæt|hvor var jeg|lektion/.test(s)) return { text: k.nextTitle ? `Næste: ${k.nextTitle}.` : "Din næste lektion.", go: { label: "Start", href: k.nextHref } };
  if (/tid|minutter|timer|hvor meget/.test(s)) return { text: `${min(k.weekMinutes)} denne uge. Flot!` };
  const page = PAGES.find((p) => p.words.some((w) => s.includes(w)));
  if (page) return { text: page.text, go: { label: page.label, href: page.href } };
  if (/^(hej|hejsa|goddag|godmorgen|godaften)\b/.test(s)) return { text: "Hej! Hvad skal vi lave?" };
  if (/tak/.test(s)) return { text: "Det var så lidt." };
  return { text: "Det kan jeg ikke endnu.", go: { label: "Kurser", href: "/forloeb" } };
}

export function SofiaKort({ k, name = "" }: { k: SofiaKontekst; name?: string }) {
  // Welcome + Mød Sofia in one card (Marco 2026-12-12): the session's welcome line as the headline, Sofia under it.
  const welcome = useVelkomst(name);
  const [draft, setDraft] = useState("");
  const [ideas, setIdeas] = useState(false);
  const [msg, setMsg] = useState<Msg | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const area = useRef<HTMLDivElement>(null);
  // Keep the newest answer (and its button) in view when the space is small.
  useEffect(() => { area.current?.scrollTo({ top: area.current.scrollHeight }); }, [msg]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setDraft("");
    setIdeas(false);
    setMsg({ q: text, r: null }); // "Sofia skriver …" for a moment, then her answer
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg({ q: text, r: reply(text, k) }), 550);
  };

  return (
    <section aria-label="Velkommen og Mød Sofia" className="relative flex h-full min-h-[150px] gap-[clamp(12px,2vw,28px)] overflow-hidden rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-[clamp(18px,2.6vh,28px)] text-heading">
      {/* Left: headline, Sofia's answer and the input bar. Right: Sofia as in the lessons (Marco 2026-12-10), larger
          (about 1.75× the card, Marco: "gør Sofia større"), from the top edge down, cut off at the card's bottom. */}
      <div className="relative flex min-w-0 flex-1 flex-col">
      {/* Top row: the headline is always there (Marco 2026-12-10); Sofia's answer sits beside it, up by her. */}
      <div className="relative flex items-start gap-4">
        <div>
        <h2 className={`font-extrabold leading-[1.08] tracking-[-0.025em] text-[clamp(22px,3.4vh,32px)] transition-opacity duration-300 ${welcome ? "opacity-100" : "opacity-0"}`}>{welcome ?? "\u00a0"}</h2>
        <p className="mt-1.5 text-[clamp(13px,1.8vh,15.5px)] leading-snug text-heading/65">Jeg er Sofia, din læringsmakker. Spørg mig om alt i dine kurser, prompts eller AI i dit arbejde.</p>
        </div>
      </div>

      {/* Sofia's answer, between the headline and the input bar. Only the latest question and answer. */}
      <div ref={area} aria-live="polite" className="relative min-h-[40px] flex-1 pt-1 pr-2">
        {/* Sofia's answer in the free space under the subtitle, right side by her; plain text and a button, no bubble
            (Marco 2026-12-10: "hvad hvis du fjerner tale bubblen"). */}
        {msg && (
          <div className="absolute top-1/2 right-[4%] z-10 max-w-[58%] -translate-y-1/2">
            {msg.r === null
              ? <p className="text-[13px] text-heading/55">Sofia skriver …</p>
              : (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <p className="text-[14px] leading-snug text-heading">{msg.r.text}</p>
                  {msg.r.go && <Link href={msg.r.go.href} className="inline-flex h-7 items-center gap-1.5 rounded-[8px] px-2.5 text-[12.5px] font-semibold text-white transition hover:-translate-y-px" style={{ background: ORANGE }}>{msg.r.go.label}<ArrowRightIcon size={13} weight="bold" /></Link>}
                </div>
              )}
          </div>
        )}
        {msg && (
          <div className="flex min-h-full flex-col gap-2">
            {/* Your question: bottom left, just above the + button (Marco 2026-12-10). */}
            <p className="mt-auto self-start truncate rounded-[8px] rounded-bl-[2px] bg-[#141416]/[0.06] px-3 py-1 text-[12.5px] text-heading/80 max-w-[40%]">{msg.q}</p>
          </div>
        )}
      </div>

      <div className="relative pt-2">
        {ideas && (
          <div className="absolute bottom-[calc(100%-4px)] left-0 z-10 flex flex-col items-start gap-1.5 pb-2">
            {SUGGEST.map((s) => <button key={s} type="button" onClick={() => ask(s)} className="rounded-[10px] border border-[#e6e6e9] bg-pf-white px-3.5 py-1.5 text-left text-[13px] font-medium text-heading shadow-[0_4px_14px_-6px_rgba(20,20,22,.18)] hover:bg-[#f7f7f8]">{s}</button>)}
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); ask(draft); }} className="flex h-[42px] items-center gap-2 rounded-[10px] border border-[#e6e6e9] bg-[#f7f7f8] pl-1.5 pr-1.5 focus-within:border-[#141416]/30">
          <button type="button" onClick={() => setIdeas((o) => !o)} aria-expanded={ideas} aria-label="Forslag til spørgsmål" className="grid size-7 shrink-0 place-items-center rounded-[4px] bg-[#141416] text-white transition hover:bg-[#2a2a2e]"><PlusIcon size={14} weight="bold" className={`transition-transform ${ideas ? "rotate-45" : ""}`} /></button>
          <label htmlFor="sofia-kort" className="sr-only">Skriv til Sofia</label>
          <input id="sofia-kort" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Skriv dit spørgsmål her …" className="min-w-0 flex-1 bg-transparent px-1 text-[13px] text-heading outline-none placeholder:text-heading/45" />
          <button type="submit" aria-label="Send" disabled={!draft.trim()} className="grid size-7 shrink-0 place-items-center rounded-[4px] text-white transition disabled:opacity-45" style={{ background: ORANGE }}><ArrowUpIcon size={14} weight="bold" /></button>
        </form>
      </div>
      </div>
      <Image src="/img/sofia-4.webp" alt="" width={574} height={1800} priority className="pointer-events-none relative -mt-[calc(clamp(18px,2.6vh,28px)-14px)] -mb-[calc(var(--sofia-h)-100%-clamp(18px,2.6vh,28px)+14px)] h-[var(--sofia-h)] w-auto shrink-0 self-start select-none drop-shadow-[0_10px_24px_rgba(26,15,12,.18)]" style={{ ["--sofia-h" as string]: "calc((100% + 2 * clamp(18px, 2.6vh, 28px)) * 1.75)" }} />
    </section>
  );
}
