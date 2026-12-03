"use client";

// Playbook (Marco 2026-12-02 reference: "Færdige AI-skabeloner, prompts og workflows til dit arbejde"). Search and
// filters on top, the plays as rows on the left (like Mine kurser), the chosen play on the right with the ready-to-use
// prompt, Kopiér and Prøv i øvemiljøet. Example content until there is a content backend. The page never scrolls.
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRightIcon, CheckIcon, CopyIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";

type Kind = "Prompt" | "Skabelon" | "Workflow";
interface Play { id: string; t: string; d: string; kind: Kind; area: string; min: number; img: string; prompt: string; steps?: string[]; tip: string }

export const PLAYS: Play[] = [
  { id: "kundemail", t: "Forbedr en kundemail", d: "Gør en mail kortere, venligere og tydeligere.", kind: "Prompt", area: "Mails", min: 3, img: "/img/kort-mails.webp",
    prompt: "Her er en mail, jeg vil sende til en kunde. Gør den kortere og venligere, behold alle fakta, og slut med ét tydeligt næste skridt. Højst 120 ord.\n\n[Indsæt din mail uden navne og tal]", tip: "Fortæl hvem kunden er, så rammer tonen bedre." },
  { id: "moedereferat", t: "Mødereferat på 5 punkter", d: "Fra lange noter til beslutninger, ansvarlige og deadlines.", kind: "Skabelon", area: "Møder", min: 4, img: "/img/kort-projects.webp",
    prompt: "Lav et referat af disse mødenoter med tre afsnit: Beslutninger, Hvem gør hvad, Deadlines. Højst 5 punkter i alt. Skriv det, så en der ikke var med, forstår det.\n\n[Indsæt noter]", tip: "Bed om en version til mail bagefter." },
  { id: "tilbud", t: "Første udkast til et tilbud", d: "Struktur og tekst til et tilbud, du selv retter til.", kind: "Skabelon", area: "Salg", min: 6, img: "/img/kort-app.webp",
    prompt: "Skriv et første udkast til et tilbud til [type kunde] om [ydelse]. Brug afsnittene: Jeres behov, Vores løsning, Pris og vilkår, Næste skridt. Venlig og konkret tone.", tip: "Indsæt jeres egne priser selv, aldrig i prompten." },
  { id: "opfoelgning", t: "Opfølgning efter salgsmøde", d: "En kort mail, der fører til næste møde.", kind: "Prompt", area: "Salg", min: 3, img: "/img/kort-mails.webp",
    prompt: "Skriv en kort opfølgningsmail til en [modtager] efter vores møde om [emne]. Målet er et nyt møde i næste uge. Uformel tone, højst 120 ord, og to forslag til emnelinje.", tip: "Jo mere du siger om mødet, jo bedre bliver mailen." },
  { id: "data", t: "Find tendenser i et regneark", d: "Stil spørgsmål til dine tal i almindeligt sprog.", kind: "Prompt", area: "Data", min: 5, img: "/img/kort-data.webp",
    prompt: "Her er et regneark med [beskriv kolonnerne]. Find de tre vigtigste tendenser, og forklar dem i almindeligt sprog. Vis resultatet i en lille tabel.", tip: "Fjern persondata, før du indsætter tal." },
  { id: "jobopslag", t: "Jobopslag der skiller sig ud", d: "Et klart opslag med de rigtige krav.", kind: "Skabelon", area: "HR", min: 5, img: "/img/kort-projects.webp",
    prompt: "Skriv et jobopslag til stillingen [titel] i [afdeling]. Afsnit: Om jobbet, Det du skal lave, Det vi forventer, Det vi tilbyder. Inkluderende sprog, højst 250 ord.", tip: "Bed om at fjerne krav, der ikke er nødvendige." },
  { id: "ugerapport", t: "Ugerapport på 10 minutter", d: "Fra stikord til en rapport, din chef kan læse på 1 minut.", kind: "Workflow", area: "Ledelse", min: 10, img: "/img/kort-automation.webp",
    prompt: "Lav en ugerapport ud fra mine stikord. Afsnit: Det gik godt, Udfordringer, Næste uge. Højst 150 ord.\n\n[Indsæt stikord]",
    steps: ["Saml ugens stikord i én liste.", "Kør prompten og læs svaret igennem.", "Tilføj tal og navne selv, og send."], tip: "Gem prompten i et Claude-projekt, så du kan genbruge den hver fredag." },
  { id: "klage", t: "Svar på en klage", d: "Rolig, saglig og løsningsorienteret.", kind: "Prompt", area: "Kundeservice", min: 3, img: "/img/kort-mails.webp",
    prompt: "Hjælp mig med at svare på denne klage. Anerkend problemet, forklar kort hvad der skete, og foreslå en løsning. Rolig og venlig tone, højst 120 ord.\n\n[Indsæt klagen uden navne]", tip: "Læs svaret højt, før du sender det." },
  { id: "praesentation", t: "Præsentation fra et dokument", d: "Gør et langt dokument til 6 slides.", kind: "Workflow", area: "Møder", min: 12, img: "/img/kort-video.webp",
    prompt: "Lav en præsentation på 6 slides ud fra dette dokument. For hver slide: en titel og højst 3 punkter. Til sidst en slide med næste skridt.\n\n[Indsæt dokumentet]",
    steps: ["Kør prompten i dit AI-værktøj.", "Kopiér slides ind i jeres skabelon.", "Tilføj billeder og tal selv."], tip: "Bed om talepunkter til hver slide bagefter." },
];
const AREAS = ["Alle", ...Array.from(new Set(PLAYS.map((p) => p.area)))];
const KINDS: ("Alle" | Kind)[] = ["Alle", "Prompt", "Skabelon", "Workflow"];

export function Playbook() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("Alle");
  const [kind, setKind] = useState<"Alle" | Kind>("Alle");
  // ?p=<id> opens a play directly (from the search in the top bar).
  const wanted = useSearchParams().get("p");
  const [sel, setSel] = useState(PLAYS.find((x) => x.id === wanted)?.id ?? PLAYS[0].id);
  const [copied, setCopied] = useState(false);
  const list = useMemo(() => PLAYS.filter((p) => (area === "Alle" || p.area === area) && (kind === "Alle" || p.kind === kind) && (!q || `${p.t} ${p.d} ${p.area}`.toLowerCase().includes(q.toLowerCase()))), [q, area, kind]);
  const p = PLAYS.find((x) => x.id === sel) ?? PLAYS[0];
  const copy = async () => { try { await navigator.clipboard.writeText(p.prompt); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* not allowed */ } };

  return (
    <div className="flex flex-col gap-4 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <header className="flex shrink-0 flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">Playbook</h1>
          <p className="mt-0.5 text-[15px] text-heading/70">Færdige AI-skabeloner, prompts og workflows til dit arbejde.</p>
        </div>
        <label data-tour="pb-soeg" className="relative w-full max-w-[420px]">
          <span className="sr-only">Søg i Playbook</span>
          <MagnifyingGlassIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-heading/50" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Søg efter en opgave, fx mødereferat" className="h-11 w-full rounded-full border border-[var(--pf-ebe4e0)] bg-pf-white pl-11 pr-4 text-[14px] outline-none placeholder:text-heading/45 focus:border-[#FF7A2F]" />
        </label>
      </header>

      <div data-tour="pb-filtre" className="flex shrink-0 flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap rounded-[12px] border border-[var(--pf-ebe4e0)] bg-pf-white p-[3px]">
          {AREAS.map((a) => <button key={a} type="button" onClick={() => setArea(a)} aria-pressed={area === a} className={`h-8 rounded-[9px] px-3.5 text-[13.5px] font-medium transition ${area === a ? "text-pf-white" : "hover:bg-[var(--pf-f7f2ee)]"}`} style={area === a ? { background: ORANGE } : undefined}>{a}</button>)}
        </div>
        <div className="inline-flex rounded-full bg-pf-white p-1">
          {KINDS.map((k) => <button key={k} type="button" onClick={() => setKind(k)} aria-pressed={kind === k} className={`rounded-full px-3.5 py-1 text-[12.5px] font-semibold transition ${kind === k ? "text-pf-white" : "hover:bg-[var(--pf-f3eeeb)]"}`} style={kind === k ? { background: ORANGE } : undefined}>{k}</button>)}
        </div>
      </div>

      <div className="grid min-h-0 flex-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Plays */}
        <ul data-tour="pb-liste" className="flex min-h-0 flex-col gap-1.5 overflow-y-auto pr-1 [scrollbar-width:none]">
          {list.map((x) => (
            <li key={x.id}>
              <button type="button" onClick={() => { setSel(x.id); setCopied(false); }} aria-pressed={sel === x.id} className={`flex w-full items-center gap-4 rounded-[16px] p-1.5 text-left transition ${sel === x.id ? "bg-pf-white shadow-[0_0_0_1.5px_#FF7A2F]" : "hover:bg-pf-white"}`}>
                <img src={x.img} alt="" className="h-[64px] w-[112px] shrink-0 rounded-[12px] object-cover" />
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[15.5px] font-semibold">{x.t}</b>
                  <span className="mt-1 block truncate text-[13px] text-heading/65">{x.d}</span>
                  <span className="mt-1 block text-[12px] text-heading/50">{x.kind} · {x.area} · {x.min} min</span>
                </span>
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="px-2 py-8 text-center text-[14px] text-heading/60">Ingen skabeloner matcher. Prøv et andet ord.</li>}
        </ul>

        {/* Chosen play */}
        <section data-tour="pb-valgt" className={`${CARD} flex min-h-0 flex-col p-5`} aria-label={p.t}>
          <div className="shrink-0">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#d9541e]">{p.kind} · {p.area}</p>
            <h2 className="mt-1 text-[22px] font-extrabold leading-tight tracking-[-0.02em]">{p.t}</h2>
            <p className="mt-1 text-[14px] text-heading/70">{p.d}</p>
          </div>
          <div className="mt-4 min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
            {p.steps && (
              <ol className="mb-4 flex flex-col gap-2">
                {p.steps.map((s, i) => <li key={s} className="flex gap-3 text-[14px]"><b className="grid size-6 shrink-0 place-items-center rounded-full text-[12px] text-pf-white" style={{ background: ORANGE }}>{i + 1}</b><span className="pt-0.5">{s}</span></li>)}
              </ol>
            )}
            <p className="text-[13px] font-semibold">Prompt</p>
            <pre className="mt-1.5 whitespace-pre-wrap rounded-[14px] bg-[#f7f7f8] p-4 font-sans text-[14px] leading-relaxed text-heading/85">{p.prompt}</pre>
            <p className="mt-3 text-[13px] text-heading/65"><b className="text-heading">Tip:</b> {p.tip}</p>
            <p className="mt-2 text-[12px] text-heading/50">Skriv ikke personoplysninger, kundenavne eller fortrolige tal i prompten.</p>
          </div>
          <div className="mt-4 flex shrink-0 flex-wrap gap-3 border-t border-[#f0f0f2] pt-4">
            <button type="button" onClick={copy} className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141416]/20 px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]">{copied ? <CheckIcon size={16} weight="bold" className="text-[#FF7A2F]" /> : <CopyIcon size={16} />}{copied ? "Kopieret" : "Kopiér prompt"}</button>
            <Link href="/sandkasse" className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-pf-white transition hover:brightness-105" style={{ background: ORANGE }}>Prøv i øvemiljøet<ArrowRightIcon size={15} weight="bold" /></Link>
          </div>
        </section>
      </div>
    </div>
  );
}
