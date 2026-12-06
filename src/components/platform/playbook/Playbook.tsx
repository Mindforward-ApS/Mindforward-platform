"use client";

// Playbook (Marco 2026-12-06): the library of everything that fits your job title: prompts, skills, connectors,
// sources, GitHub repos and YouTube videos. By default only what fits your own stilling (src/lib/profil/stilling.ts);
// "Alle" shows the rest. Same system as the dashboard: light grey page, white cards, 20px headings. List on the left with
// an icon per type, the chosen item on the right with what to do with it (copy the prompt, try it in Øvemiljø, or open
// the source). External links were checked to open (2026-12-06). Example content until there is a content backend.
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRightIcon, ArrowSquareOutIcon, BookOpenTextIcon, ChatTextIcon, CheckIcon, CopyIcon, GithubLogoIcon, LightningIcon,
  PlugsConnectedIcon, YoutubeLogoIcon, type Icon,
} from "@phosphor-icons/react";
import { minStilling, type Stilling } from "@/lib/profil/stilling";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BOX = "rounded-[14px] border border-[#ececef] bg-pf-white";

type Kind = "Prompt" | "Skill" | "Connector" | "Kilde" | "GitHub" | "YouTube";
interface Item {
  id: string; t: string; d: string; kind: Kind; area: string; roles: Stilling[];
  min?: number; prompt?: string; steps?: string[]; tip?: string; url?: string; meta?: string; logo?: string;
}
const KIND: Record<Kind, { Icon: Icon; tab: string }> = {
  Prompt: { Icon: ChatTextIcon, tab: "Prompts" },
  Skill: { Icon: LightningIcon, tab: "Skills" },
  Connector: { Icon: PlugsConnectedIcon, tab: "Connectors" },
  Kilde: { Icon: BookOpenTextIcon, tab: "Kilder" },
  GitHub: { Icon: GithubLogoIcon, tab: "GitHub" },
  YouTube: { Icon: YoutubeLogoIcon, tab: "YouTube" },
};
const ALL: Stilling[] = ["Direktør", "Sælger", "HR", "Kundeservice", "Økonomi"];

export const PLAYS: Item[] = [
  // Prompts
  { id: "beslutning", kind: "Prompt", t: "Beslutningsoplæg på én side", d: "Fra et rodet problem til et klart valg med fordele og risici.", area: "Ledelse", min: 8, roles: ["Direktør"],
    prompt: "Lav et beslutningsoplæg på højst én side om [emne]. Afsnit: Baggrund, Muligheder (2–3), Fordele og risici for hver, Min anbefaling, Næste skridt. Skriv kort og konkret, så ledelsen kan beslutte på mødet.\n\n[Indsæt dine noter uden fortrolige tal]", tip: "Bed bagefter om de tre spørgsmål, bestyrelsen sandsynligvis stiller." },
  { id: "tal", kind: "Prompt", t: "Kommentér månedens tal", d: "En kort forklaring på, hvad tallene betyder, og hvad I gør nu.", area: "Økonomi", min: 5, roles: ["Direktør", "Økonomi"],
    prompt: "Her er månedens nøgletal sammenlignet med budget og sidste år: [indsæt tal]. Skriv en kort kommentar til ledelsen: de tre vigtigste afvigelser, mulige årsager og hvad vi bør gøre. Højst 150 ord.", tip: "Brug afrundede tal, eller beskriv dem i procent, hvis de er fortrolige." },
  { id: "firmabesked", kind: "Prompt", t: "Besked til hele firmaet", d: "Klar og menneskelig kommunikation om en ændring.", area: "Kommunikation", min: 4, roles: ["Direktør", "HR"],
    prompt: "Skriv en besked til alle medarbejdere om [ændring]. Forklar hvorfor, hvad det betyder for dem, og hvad der sker nu. Ærlig og varm tone, højst 180 ord. Giv mig også en kortere version til intranettet.", tip: "Læs den igennem med en medarbejders øjne, før du sender." },
  { id: "svaer-samtale", kind: "Prompt", t: "Forbered en svær samtale", d: "Struktur og formuleringer til en samtale, du helst vil gøre godt.", area: "Ledelse", min: 6, roles: ["Direktør", "HR"],
    prompt: "Hjælp mig med at forberede en samtale med en medarbejder om [situation, uden navne]. Giv mig: en god åbning, tre ting jeg skal sige tydeligt, de svar jeg kan forvente, og hvordan jeg afslutter med en aftale.", tip: "Øv den højt én gang. Det hjælper mere end at læse den." },
  { id: "praesentation", kind: "Prompt", t: "Præsentation fra et dokument", d: "Gør et langt dokument til 6 slides.", area: "Møder", min: 12, roles: ["Direktør", "Sælger"],
    prompt: "Lav en præsentation på 6 slides ud fra dette dokument. For hver slide: en titel og højst 3 punkter. Til sidst en slide med næste skridt.\n\n[Indsæt dokumentet]",
    steps: ["Kør prompten i dit AI-værktøj.", "Kopiér slides ind i jeres skabelon.", "Tilføj billeder og tal selv."], tip: "Bed om talepunkter til hver slide bagefter." },
  { id: "data", kind: "Prompt", t: "Find tendenser i et regneark", d: "Stil spørgsmål til dine tal i almindeligt sprog.", area: "Data", min: 5, roles: ["Direktør", "Økonomi", "Sælger"],
    prompt: "Her er et regneark med [beskriv kolonnerne]. Find de tre vigtigste tendenser, og forklar dem i almindeligt sprog. Vis resultatet i en lille tabel.", tip: "Fjern persondata, før du indsætter tal." },
  { id: "kundemail", kind: "Prompt", t: "Forbedr en kundemail", d: "Gør en mail kortere, venligere og tydeligere.", area: "Mails", min: 3, roles: ["Sælger", "Kundeservice"],
    prompt: "Her er en mail, jeg vil sende til en kunde. Gør den kortere og venligere, behold alle fakta, og slut med ét tydeligt næste skridt. Højst 120 ord.\n\n[Indsæt din mail uden navne og tal]", tip: "Fortæl hvem kunden er, så rammer tonen bedre." },
  { id: "tilbud", kind: "Prompt", t: "Første udkast til et tilbud", d: "Struktur og tekst til et tilbud, du selv retter til.", area: "Salg", min: 6, roles: ["Sælger"],
    prompt: "Skriv et første udkast til et tilbud til [type kunde] om [ydelse]. Brug afsnittene: Jeres behov, Vores løsning, Pris og vilkår, Næste skridt. Venlig og konkret tone.", tip: "Indsæt jeres egne priser selv, aldrig i prompten." },
  { id: "jobopslag", kind: "Prompt", t: "Jobopslag der skiller sig ud", d: "Et klart opslag med de rigtige krav.", area: "HR", min: 5, roles: ["HR"],
    prompt: "Skriv et jobopslag til stillingen [titel] i [afdeling]. Afsnit: Om jobbet, Det du skal lave, Det vi forventer, Det vi tilbyder. Inkluderende sprog, højst 250 ord.", tip: "Bed om at fjerne krav, der ikke er nødvendige." },
  { id: "klage", kind: "Prompt", t: "Svar på en klage", d: "Rolig, saglig og løsningsorienteret.", area: "Kundeservice", min: 3, roles: ["Kundeservice"],
    prompt: "Hjælp mig med at svare på denne klage. Anerkend problemet, forklar kort hvad der skete, og foreslå en løsning. Rolig og venlig tone, højst 120 ord.\n\n[Indsæt klagen uden navne]", tip: "Læs svaret højt, før du sender det." },

  // Skills (the same three as Værktøjer on the dashboard)
  { id: "skill-referat", kind: "Skill", t: "Mødereferat", d: "Beslutninger og ansvarlige på 1 minut.", area: "Møder", roles: ALL,
    steps: ["Indsæt dine noter eller udskriften fra mødet.", "AI'en laver Beslutninger, Hvem gør hvad og Deadlines.", "Ret navne og datoer selv, og send."], tip: "Prøv den i øvemiljøet med et øvemøde, før du bruger den på et rigtigt." },
  { id: "skill-ugerapport", kind: "Skill", t: "Ugerapport", d: "Fra stikord til en klar rapport.", area: "Ledelse", roles: ["Direktør", "Sælger", "Kundeservice"],
    steps: ["Skriv ugens stikord, også de halve.", "AI'en sorterer i Det gik godt, Udfordringer og Næste uge.", "Tilføj tal selv, og send fredag."], tip: "Samme opbygning hver uge gør rapporterne nemme at sammenligne." },
  { id: "skill-feedback", kind: "Skill", t: "Feedback til teamet", d: "Konkret, venlig og ligetil.", area: "Ledelse", roles: ["Direktør", "HR"],
    steps: ["Beskriv situationen uden navne.", "AI'en foreslår feedback med et konkret eksempel og et næste skridt.", "Sig det med dine egne ord."], tip: "God feedback handler om det, personen gjorde, ikke om personen." },

  // Connectors (names from the sandbox catalogue; in Øvemiljø they only connect to practice data)
  { id: "c-notion", kind: "Connector", t: "Notion", d: "Noter, planer og dokumenter.", area: "Produktivitet", roles: ["Direktør", "HR"], logo: "/img/logos/notion.png",
    steps: ["Forbind Notion i dit AI-værktøj.", "Bed AI'en finde eller opsummere en side.", "Lad den skrive udkast direkte ind i Notion."], tip: "Giv kun adgang til de sider, AI'en skal bruge." },
  { id: "c-fireflies", kind: "Connector", t: "Fireflies", d: "Referater af dine møder.", area: "Møder", roles: ["Direktør", "Sælger"], logo: "/img/logos/fireflies.png",
    steps: ["Forbind Fireflies.", "Spørg: Hvad blev besluttet på mødet i tirsdags?", "Få en liste over opgaver til hver deltager."], tip: "Fortæl deltagerne, at mødet optages." },
  { id: "c-gamma", kind: "Connector", t: "Gamma", d: "Præsentationer på minutter.", area: "Møder", roles: ["Direktør", "Sælger"], logo: "/img/logos/gamma.png",
    steps: ["Forbind Gamma.", "Giv AI'en dit oplæg eller dokument.", "Få et første udkast til slides, du retter til."], tip: "Start med indholdet. Designet kan altid ændres bagefter." },
  { id: "c-m365", kind: "Connector", t: "Microsoft 365", d: "Mail, kalender og filer fra Outlook, Teams og OneDrive.", area: "Produktivitet", roles: ALL,
    steps: ["Forbind Microsoft 365.", "Spørg: Hvad skal jeg nå i dag, og hvilke mails venter på svar?", "Lad AI'en skrive udkast til svarene."], tip: "AI'en ser kun det, du selv har adgang til." },

  // Sources
  { id: "k-prompt-guide", kind: "Kilde", t: "Anthropics guide til gode prompts", d: "Den officielle guide til at skrive prompts, der virker.", area: "Prompting", roles: ALL,
    url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", meta: "docs.claude.com · engelsk", tip: "Start med afsnittet om at være klar og direkte." },
  { id: "k-copilot-learn", kind: "Kilde", t: "Microsoft Learn: Skriv gode prompts til Copilot", d: "Gratis forløb fra Microsoft om prompts i Microsoft 365 Copilot.", area: "Prompting", roles: ALL,
    url: "https://learn.microsoft.com/en-us/training/paths/craft-effective-prompts-copilot-microsoft-365/", meta: "learn.microsoft.com · engelsk", tip: "Godt, hvis I bruger Copilot i Outlook og Teams." },
  { id: "k-anthropic-learn", kind: "Kilde", t: "Anthropic Academy", d: "Gratis kurser og materialer om Claude.", area: "Læring", roles: ["Direktør", "Økonomi"],
    url: "https://www.anthropic.com/learn", meta: "anthropic.com · engelsk" },

  // GitHub
  { id: "g-skills", kind: "GitHub", t: "anthropics/skills", d: "Færdige skills til Claude, fx dokumenter, regneark og præsentationer.", area: "Skills", roles: ["Direktør", "Økonomi"],
    url: "https://github.com/anthropics/skills", meta: "Officielt repo fra Anthropic", tip: "Se, hvordan en skill er bygget, før I laver jeres egne." },
  { id: "g-claude-cookbooks", kind: "GitHub", t: "anthropics/claude-cookbooks", d: "Eksempler på, hvad man kan bygge med Claude.", area: "Eksempler", roles: ["Økonomi"],
    url: "https://github.com/anthropics/claude-cookbooks", meta: "Officielt repo fra Anthropic" },
  { id: "g-openai-cookbook", kind: "GitHub", t: "openai/openai-cookbook", d: "Eksempler og vejledninger fra OpenAI.", area: "Eksempler", roles: ["Økonomi"],
    url: "https://github.com/openai/openai-cookbook", meta: "Officielt repo fra OpenAI" },
  { id: "g-genai-beginners", kind: "GitHub", t: "microsoft/generative-ai-for-beginners", d: "Gratis begynderforløb i generativ AI fra Microsoft.", area: "Læring", roles: ALL,
    url: "https://github.com/microsoft/generative-ai-for-beginners", meta: "Officielt repo fra Microsoft" },

  // YouTube
  { id: "y-anthropic", kind: "YouTube", t: "Anthropics kanal", d: "Videoer om Claude, nye funktioner og eksempler fra arbejdet.", area: "Video", roles: ["Direktør"],
    url: "https://www.youtube.com/@anthropic-ai", meta: "YouTube-kanal" },
  { id: "y-openai", kind: "YouTube", t: "OpenAIs kanal", d: "Videoer om ChatGPT og nye funktioner.", area: "Video", roles: ALL,
    url: "https://www.youtube.com/@OpenAI", meta: "YouTube-kanal" },
  { id: "y-ledere", kind: "YouTube", t: "Videoer om AI for ledere", d: "En søgning på YouTube efter AI for ledere.", area: "Video", roles: ["Direktør"],
    url: "https://www.youtube.com/results?search_query=AI+for+ledere", meta: "YouTube-søgning" },
];

const TYPES = ["Alle", "Prompts", "Skills", "Connectors", "Kilder", "GitHub", "YouTube"] as const;
type TypeTab = (typeof TYPES)[number];
const tabOf = (k: Kind) => KIND[k].tab as TypeTab;

function Tabs<T extends string>({ items, value, onChange, label }: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="flex max-w-full overflow-x-auto rounded-[8px] bg-[#141416]/[0.05] p-0.5 [scrollbar-width:none]">
      {items.map((t) => (
        <button key={t} type="button" role="tab" aria-selected={value === t} onClick={() => onChange(t)} className={`h-7 shrink-0 rounded-[6px] px-2.5 text-[12.5px] font-semibold transition ${value === t ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}>{t}</button>
      ))}
    </div>
  );
}

function Mark({ x, size = 40 }: { x: Item; size?: number }) {
  const I = KIND[x.kind].Icon;
  if (x.logo) return <img src={x.logo} alt="" className="shrink-0 rounded-[10px] object-contain" style={{ width: size, height: size }} />;
  return <span className="grid shrink-0 place-items-center rounded-[10px] bg-[#fff1e6] text-[#d9541e]" style={{ width: size, height: size }}><I size={size / 2} weight="duotone" /></span>;
}

export function Playbook() {
  const stilling = minStilling();
  const sp = useSearchParams();
  const wanted = PLAYS.find((x) => x.id === sp.get("p")); // ?p=<id> opens an item (top bar search)
  const wantedType = TYPES.find((t) => t === sp.get("type")); // ?type=Connectors (dashboard Værktøjer → Se alle)
  const [scope, setScope] = useState<"Min stilling" | "Alle">(wanted && !wanted.roles.includes(stilling) ? "Alle" : "Min stilling");
  const [type, setType] = useState<TypeTab>(wantedType ?? "Alle");
  const list = useMemo(() => PLAYS.filter((x) => (scope === "Alle" || x.roles.includes(stilling)) && (type === "Alle" || tabOf(x.kind) === type)), [scope, type, stilling]);
  const [selId, setSel] = useState(wanted?.id ?? "");
  const p = list.find((x) => x.id === selId) ?? list[0];
  const [copied, setCopied] = useState(false);
  const copy = async () => { if (!p?.prompt) return; try { await navigator.clipboard.writeText(p.prompt); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* not allowed */ } };
  const openLabel = p?.kind === "GitHub" ? "Åbn på GitHub" : p?.kind === "YouTube" ? "Se på YouTube" : "Læs kilden";

  return (
    <div data-pf-cream data-pf-dash className="grid gap-x-5 pt-2 text-heading lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_auto_minmax(0,1fr)] lg:pb-5">
      <h1 className="sr-only">Playbook</h1>

      {/* Row 1: headings. Row 2: the type tabs (left) and nothing on the right. Row 3: list | chosen item. */}
      <div className="flex min-h-9 min-w-0 flex-wrap items-center justify-between gap-2">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">{scope === "Alle" ? "Hele Playbook" : `Til dig som ${stilling.toLowerCase()}`} <span className="text-[14px] font-medium text-heading/45">({list.length})</span></h2>
        <Tabs label="Vis" items={["Min stilling", "Alle"] as const} value={scope} onChange={(v) => { setScope(v); setCopied(false); }} />
      </div>
      <div className="hidden min-h-9 items-center lg:flex"><h2 className="text-[20px] font-semibold tracking-[-0.02em]">Valgt</h2></div>

      <div className="mt-[clamp(8px,1.4vh,14px)] flex min-w-0 items-center lg:col-start-1">
        <Tabs label="Type" items={TYPES} value={type} onChange={(v) => { setType(v); setCopied(false); }} />
      </div>

      <ul data-tour="pb-liste" className={`${BOX} mt-2.5 min-h-[240px] overflow-y-auto p-1.5 [scrollbar-width:none] lg:col-start-1 lg:row-start-3 lg:min-h-0`}>
        {list.map((x) => {
          const on = p?.id === x.id;
          return (
            <li key={x.id}>
              <button type="button" onClick={() => { setSel(x.id); setCopied(false); }} aria-pressed={on} className={`flex w-full items-center gap-3.5 rounded-[10px] px-3 py-2.5 text-left transition ${on ? "bg-[#fff1e6]" : "hover:bg-[#141416]/[0.03]"}`}>
                <Mark x={x} />
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[14.5px] font-semibold">{x.t}</b>
                  <span className="mt-0.5 block truncate text-[12.5px] text-heading/60">{x.d}</span>
                </span>
                <span className="shrink-0 text-right text-[12px] leading-tight text-heading/55">{x.kind}{x.min ? <><br />{x.min} min</> : null}</span>
              </button>
            </li>
          );
        })}
        {list.length === 0 && <li className="px-3 py-10 text-center text-[14px] text-heading/60">Intet her til din stilling endnu. Vælg Alle for at se resten.</li>}
      </ul>

      {p ? (
        <section data-tour="pb-valgt" aria-label={p.t} className={`${BOX} mt-5 flex min-h-0 flex-col p-5 lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:mt-[clamp(8px,1.4vh,14px)]`}>
          <div className="flex shrink-0 items-start gap-4">
            <Mark x={p} size={52} />
            <div className="min-w-0">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#d9541e]">{p.kind} · {p.area}{p.min ? ` · ${p.min} min` : ""}</p>
              <h3 className="mt-1 text-[22px] font-semibold leading-tight tracking-[-0.02em]">{p.t}</h3>
              <p className="mt-1 text-[14px] text-heading/70">{p.d}</p>
              {p.meta && <p className="mt-1 text-[12.5px] text-heading/50">{p.meta}</p>}
            </div>
          </div>
          <div className="mt-4 min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
            {p.steps && (
              <>
                <p className="text-[13px] font-semibold">{p.kind === "Prompt" ? "Sådan" : "Sådan bruger du den"}</p>
                <ol className="mb-4 mt-2 flex flex-col gap-2">
                  {p.steps.map((s, i) => <li key={s} className="flex gap-3 text-[14px]"><b className="grid size-6 shrink-0 place-items-center rounded-full text-[12px] text-pf-white" style={{ background: ORANGE }}>{i + 1}</b><span className="pt-0.5">{s}</span></li>)}
                </ol>
              </>
            )}
            {p.prompt && (
              <>
                <p className="text-[13px] font-semibold">Prompt</p>
                <pre className="mt-1.5 whitespace-pre-wrap rounded-[12px] bg-[#f4f4f6] p-4 font-sans text-[14px] leading-relaxed text-heading/85">{p.prompt}</pre>
              </>
            )}
            {p.tip && <p className="mt-3 text-[13px] text-heading/65"><b className="text-heading">Tip:</b> {p.tip}</p>}
            {(p.prompt || p.kind === "Connector") && <p className="mt-2 text-[12px] text-heading/50">Skriv ikke personoplysninger, kundenavne eller fortrolige tal i AI-værktøjer.</p>}
          </div>
          <div className="mt-4 flex shrink-0 flex-wrap gap-3">
            {p.prompt && <button type="button" onClick={copy} className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141416]/20 px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]">{copied ? <CheckIcon size={16} weight="bold" className="text-[#FF7A2F]" /> : <CopyIcon size={16} />}{copied ? "Kopieret" : "Kopiér prompt"}</button>}
            {p.url
              ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-pf-white transition hover:brightness-105" style={{ background: ORANGE }}>{openLabel}<ArrowSquareOutIcon size={15} weight="bold" /></a>
              : <Link href="/sandkasse" className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-pf-white transition hover:brightness-105" style={{ background: ORANGE }}>Prøv i øvemiljøet<ArrowRightIcon size={15} weight="bold" /></Link>}
          </div>
        </section>
      ) : <div className={`${BOX} mt-5 lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:mt-[clamp(8px,1.4vh,14px)]`} />}
    </div>
  );
}
