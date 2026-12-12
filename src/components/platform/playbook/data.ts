// Playbook content (Marco 2026-12-06): everything that fits a job title: prompts, skills, connectors, sources, GitHub
// repos and YouTube. Plain data (no React), shared by the six category boxes (/playbook), each category's page
// (/playbook/<slug>) and the top bar search. External links were checked to open on 2026-12-06. Example content
// until there is a content backend.
import type { Stilling } from "@/lib/profil/stilling";

export type Kind = "Prompt" | "Skill" | "Connector" | "Kilde" | "GitHub" | "YouTube" | "Nyhed";
export interface Item {
  id: string; t: string; d: string; kind: Kind; area: string; roles: Stilling[];
  min?: number; prompt?: string; steps?: string[]; tip?: string; url?: string; meta?: string; logo?: string;
}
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


/** The six boxes on /playbook; each opens /playbook/<slug> with everything of that kind. */
export const CATEGORIES: { slug: string; kind: Kind; t: string; d: string }[] = [
  { slug: "prompts", kind: "Prompt", t: "Prompts", d: "Færdige prompts, du kopierer og bruger med det samme." },
  { slug: "skills", kind: "Skill", t: "Skills", d: "Faste arbejdsgange, AI'en kan gøre for dig igen og igen." },
  { slug: "connectors", kind: "Connector", t: "Connectors", d: "Forbind AI til de værktøjer, du allerede bruger." },
  { slug: "nyheder", kind: "Nyhed", t: "AI-nyheder", d: "Det nye i ChatGPT, Claude og Copilot, der betyder noget for dit arbejde." },
  { slug: "github", kind: "GitHub", t: "GitHub", d: "Repos med skills, eksempler og gratis forløb." },
  { slug: "youtube", kind: "YouTube", t: "YouTube", d: "Kanaler og videoer, der viser det i praksis." },
];
export const categoryOf = (k: Kind) => CATEGORIES.find((c) => c.kind === k);
export const findCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
