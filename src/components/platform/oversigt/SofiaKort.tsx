"use client";

// "Mød Sofia" on the dashboard (Marco 2026-12-06): dark card with the headline, Sofia waving on the right and a glass
// input bar at the bottom. Sofia answers right in the card, in the space between the headline and the input bar. She is
// a small helper: short questions, how far you are, and she sends you on to other pages with a button.
// No AI yet: replies are picked by keywords from the learner's own course data (example courses for now).
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ArrowUpIcon, PlusIcon } from "@phosphor-icons/react";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const SUGGEST = ["Hvor langt er jeg?", "Hvad er min næste lektion?", "Åbn Playbook"];

export interface SofiaKontekst { course: string; done: number; total: number; nextTitle: string | null; nextHref: string; weekMinutes: number }
type Reply = { text: string; go?: { label: string; href: string } };
type Msg = { q: string; r: Reply | null };

const min = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} t ${m % 60} min` : `${m} min`);

// Pages Sofia can send you to, found by the words people use for them.
const PAGES: { words: string[]; label: string; href: string; text: string }[] = [
  { words: ["kurser", "kursus", "forløb"], label: "Åbn Kurser", href: "/forloeb", text: "Alle dine kurser ligger under Kurser." },
  { words: ["playbook", "prompt", "skabelon", "workflow"], label: "Åbn Playbook", href: "/playbook", text: "I Playbook finder du færdige prompts og skabeloner, du kan kopiere." },
  { words: ["øvemiljø", "øve", "øv ", "sandkasse", "øvelse"], label: "Åbn Øvemiljø", href: "/sandkasse", text: "I Øvemiljø kan du prøve det af med øvedata. Du kan ikke gøre noget forkert." },
  { words: ["præstation", "badge", "point", "niveau", "streak", "stime"], label: "Åbn Præstationer", href: "/praestationer", text: "Dine point, badges og dage i træk står under Præstationer." },
  { words: ["indstilling", "profil", "konto", "adgangskode"], label: "Åbn Indstillinger", href: "/konto", text: "Det finder du under Indstillinger." },
  { words: ["hjælp", "support", "fejl", "virker ikke"], label: "Åbn Hjælp", href: "/hjaelp", text: "Under Hjælp kan du søge i svarene eller skrive til os." },
];

function reply(q: string, k: SofiaKontekst): Reply {
  const s = q.toLowerCase();
  const pct = Math.round((k.done / k.total) * 100);
  const next = k.nextTitle ? `lektion ${k.done + 1}: ${k.nextTitle}` : "næste lektion";
  if (/hvor langt|fremskridt|status|procent|hvordan går/.test(s))
    return { text: `Du er ${pct}% inde i ${k.course} (${k.done} af ${k.total} lektioner). Næste er ${next}.`, go: { label: `Fortsæt ${next.split(":")[0]}`, href: k.nextHref } };
  if (/næste|fortsæt|hvor var jeg|lektion/.test(s))
    return { text: `Din næste er ${next} i ${k.course}. Den tager cirka 10 minutter.`, go: { label: "Start lektionen", href: k.nextHref } };
  if (/tid|minutter|timer|hvor meget/.test(s))
    return { text: `Du har lært i ${min(k.weekMinutes)} i denne uge. Flot, hold det kørende.` };
  const page = PAGES.find((p) => p.words.some((w) => s.includes(w)));
  if (page) return { text: page.text, go: { label: page.label, href: page.href } };
  if (/^(hej|hejsa|goddag|godmorgen|godaften)\b/.test(s)) return { text: "Hej! Spørg mig, hvor langt du er, eller hvad du skal lave nu." };
  if (/tak/.test(s)) return { text: "Det var så lidt. Sig til, hvis du skal videre." };
  return { text: "Det kan jeg ikke svare på endnu. Spørg mig, hvor langt du er, eller bed mig åbne Kurser, Playbook eller Øvemiljø." };
}

export function SofiaKort({ k }: { k: SofiaKontekst }) {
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
    <section aria-label="Mød Sofia" className="relative flex h-full min-h-[150px] gap-[clamp(12px,2vw,28px)] overflow-hidden rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-[clamp(18px,2.6vh,28px)] text-heading">
      {/* Left: headline, Sofia's answer and the input bar. Right: Sofia as in the lessons (Marco 2026-12-10), larger
          (about 1.75× the card, Marco: "gør Sofia større"), from the top edge down, cut off at the card's bottom. */}
      <div className="relative flex min-w-0 flex-1 flex-col">
      {/* Top row: the headline is always there (Marco 2026-12-10); Sofia's answer sits beside it, up by her. */}
      <div className="relative flex items-start gap-4">
        <div className={msg ? "w-[clamp(150px,30%,260px)] shrink-0" : ""}>
        <h2 className={`font-extrabold leading-[1.08] tracking-[-0.025em] transition-[font-size] duration-200 ${msg ? "text-[clamp(18px,2.6vh,24px)]" : "text-[clamp(22px,3.4vh,32px)]"}`}>Mød Sofia, din læringsmakker</h2>
        {!msg && <p className="mt-1.5 text-[clamp(13px,1.8vh,15.5px)] leading-snug text-heading/65">Spørg om alt i dine kurser, prompts eller AI i dit arbejde.</p>}
        </div>
        {/* Sofia's answer as a speech bubble up by her (Marco 2026-12-10): top right, tail pointing at her. */}
        {msg && (
            <div className="absolute top-0 right-0 z-10 w-[calc(100%-clamp(150px,30%,260px)-16px)] rounded-[12px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3 py-2 shadow-[0_10px_30px_-18px_rgba(26,15,12,.45)]">
              <span aria-hidden className="absolute top-3 -right-[7px] size-3.5 rotate-45 border-t border-r border-[var(--pf-ebe4e0)] bg-pf-white" />
              {msg.r === null
                ? <p className="text-[13px] text-heading/55">Sofia skriver …</p>
                : (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <p className="text-[clamp(13px,1.8vh,15px)] leading-snug text-heading">{msg.r.text}</p>
                    {msg.r.go && <Link href={msg.r.go.href} className="inline-flex h-7 items-center gap-1.5 rounded-[8px] px-2.5 text-[12.5px] font-semibold text-white transition hover:-translate-y-px" style={{ background: ORANGE }}>{msg.r.go.label}<ArrowRightIcon size={13} weight="bold" /></Link>}
                  </div>
                )}
            </div>
        )}
      </div>

      {/* Sofia's answer, between the headline and the input bar. Only the latest question and answer. */}
      <div ref={area} aria-live="polite" className="relative min-h-0 flex-1 overflow-y-auto pt-1 pr-2 [scrollbar-width:none]">
        {msg && (
          <div className="flex min-h-full flex-col gap-2">
            {/* Your question: bottom left, just above the + button (Marco 2026-12-10). */}
            <p className="mt-auto self-start truncate rounded-[12px] rounded-bl-[4px] bg-[#141416]/[0.06] px-3 py-1 text-[12.5px] text-heading/80 max-w-[80%]">{msg.q}</p>
          </div>
        )}
      </div>

      <div className="relative pt-2">
        {ideas && (
          <div className="absolute bottom-[calc(100%-4px)] left-0 z-10 flex flex-col items-start gap-1.5 pb-2">
            {SUGGEST.map((s) => <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-[#e6e6e9] bg-pf-white px-3.5 py-1.5 text-left text-[13px] font-medium text-heading shadow-[0_4px_14px_-6px_rgba(20,20,22,.18)] hover:bg-[#f7f7f8]">{s}</button>)}
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); ask(draft); }} className="flex h-[52px] items-center gap-2 rounded-[14px] border border-[#e6e6e9] bg-[#f7f7f8] pl-2 pr-2 focus-within:border-[#141416]/30">
          <button type="button" onClick={() => setIdeas((o) => !o)} aria-expanded={ideas} aria-label="Forslag til spørgsmål" className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#141416] text-white transition hover:bg-[#2a2a2e]"><PlusIcon size={16} weight="bold" className={`transition-transform ${ideas ? "rotate-45" : ""}`} /></button>
          <label htmlFor="sofia-kort" className="sr-only">Skriv til Sofia</label>
          <input id="sofia-kort" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Skriv dit spørgsmål her …" className="min-w-0 flex-1 bg-transparent px-1 text-[14px] text-heading outline-none placeholder:text-heading/45" />
          <button type="submit" aria-label="Send" disabled={!draft.trim()} className="grid size-9 shrink-0 place-items-center rounded-[10px] text-white transition disabled:opacity-45" style={{ background: ORANGE }}><ArrowUpIcon size={16} weight="bold" /></button>
        </form>
      </div>
      </div>
      <Image src="/img/sofia-4.webp" alt="" width={574} height={1800} priority className="pointer-events-none relative -mt-[calc(clamp(18px,2.6vh,28px)-14px)] -mb-[calc(var(--sofia-h)-100%-clamp(18px,2.6vh,28px)+14px)] h-[var(--sofia-h)] w-auto shrink-0 self-start select-none drop-shadow-[0_10px_24px_rgba(26,15,12,.18)]" style={{ ["--sofia-h" as string]: "calc((100% + 2 * clamp(18px, 2.6vh, 28px)) * 1.75)" }} />
    </section>
  );
}
