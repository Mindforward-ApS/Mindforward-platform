// Playbook content (Marco 2026-12-06): everything that fits a job title: prompts, skills, connectors, sources, GitHub
// repos and YouTube. Plain data (no React), shared by the six category boxes (/playbook), each category's page
// (/playbook/<slug>) and the top bar search. External links were checked to open on 2026-12-06. Example content
// until there is a content backend. Every item and category has an `en` block (English UI, Marco 2026-12-15); use
// playFor / categoryText to get the texts for a language.
import type { Stilling } from "@/lib/profil/stilling";
import type { Locale } from "@/lib/i18n/locale";

export type Kind = "Prompt" | "Skill" | "Connector" | "Kilde" | "GitHub" | "YouTube" | "Nyhed";
export interface Item {
  id: string; t: string; d: string; kind: Kind; area: string; roles: Stilling[];
  min?: number; prompt?: string; steps?: string[]; tip?: string; url?: string; meta?: string; logo?: string;
  /** English texts; a missing field (e.g. a product name) is the same in both languages. */
  en: Partial<Pick<Item, "t" | "d" | "area" | "prompt" | "steps" | "tip" | "url" | "meta">>;
}

/** The item with its texts in the given language. */
export function playFor(x: Item, locale: Locale): Item {
  return locale === "en" ? { ...x, ...x.en } : x;
}
const ALL: Stilling[] = ["Direktør", "Sælger", "HR", "Kundeservice", "Økonomi"];

export const PLAYS: Item[] = [
  // Prompts
  { id: "beslutning", kind: "Prompt", t: "Beslutningsoplæg på én side", d: "Fra et rodet problem til et klart valg med fordele og risici.", area: "Ledelse", min: 8, roles: ["Direktør"],
    prompt: "Lav et beslutningsoplæg på højst én side om [emne]. Afsnit: Baggrund, Muligheder (2–3), Fordele og risici for hver, Min anbefaling, Næste skridt. Skriv kort og konkret, så ledelsen kan beslutte på mødet.\n\n[Indsæt dine noter uden fortrolige tal]", tip: "Bed bagefter om de tre spørgsmål, bestyrelsen sandsynligvis stiller.",
    en: { t: "One-page decision brief", d: "From a messy problem to a clear choice with pros and risks.", area: "Leadership", prompt: "Write a decision brief of no more than one page about [topic]. Sections: Background, Options (2–3), Pros and risks for each, My recommendation, Next steps. Keep it short and concrete so the management team can decide at the meeting.\n\n[Paste your notes without confidential figures]", tip: "Afterwards, ask for the three questions the board is most likely to ask." } },
  { id: "tal", kind: "Prompt", t: "Kommentér månedens tal", d: "En kort forklaring på, hvad tallene betyder, og hvad I gør nu.", area: "Økonomi", min: 5, roles: ["Direktør", "Økonomi"],
    prompt: "Her er månedens nøgletal sammenlignet med budget og sidste år: [indsæt tal]. Skriv en kort kommentar til ledelsen: de tre vigtigste afvigelser, mulige årsager og hvad vi bør gøre. Højst 150 ord.", tip: "Brug afrundede tal, eller beskriv dem i procent, hvis de er fortrolige.",
    en: { t: "Comment on this month's numbers", d: "A short explanation of what the numbers mean and what you'll do now.", area: "Finance", prompt: "Here are this month's key figures compared with the budget and last year: [paste figures]. Write a short comment for management: the three most important deviations, possible causes and what we should do. No more than 150 words.", tip: "Use rounded figures, or describe them as percentages if they're confidential." } },
  { id: "firmabesked", kind: "Prompt", t: "Besked til hele firmaet", d: "Klar og menneskelig kommunikation om en ændring.", area: "Kommunikation", min: 4, roles: ["Direktør", "HR"],
    prompt: "Skriv en besked til alle medarbejdere om [ændring]. Forklar hvorfor, hvad det betyder for dem, og hvad der sker nu. Ærlig og varm tone, højst 180 ord. Giv mig også en kortere version til intranettet.", tip: "Læs den igennem med en medarbejders øjne, før du sender.",
    en: { t: "Message to the whole company", d: "Clear and human communication about a change.", area: "Communication", prompt: "Write a message to all employees about [change]. Explain why, what it means for them, and what happens now. Honest and warm tone, no more than 180 words. Also give me a shorter version for the intranet.", tip: "Read it through an employee's eyes before you send it." } },
  { id: "svaer-samtale", kind: "Prompt", t: "Forbered en svær samtale", d: "Struktur og formuleringer til en samtale, du helst vil gøre godt.", area: "Ledelse", min: 6, roles: ["Direktør", "HR"],
    prompt: "Hjælp mig med at forberede en samtale med en medarbejder om [situation, uden navne]. Giv mig: en god åbning, tre ting jeg skal sige tydeligt, de svar jeg kan forvente, og hvordan jeg afslutter med en aftale.", tip: "Øv den højt én gang. Det hjælper mere end at læse den.",
    en: { t: "Prepare for a difficult conversation", d: "Structure and wording for a conversation you want to get right.", area: "Leadership", prompt: "Help me prepare for a conversation with an employee about [situation, without names]. Give me: a good opening, three things I need to say clearly, the responses I can expect, and how to end with an agreement.", tip: "Practice it out loud once. That helps more than reading it." } },
  { id: "praesentation", kind: "Prompt", t: "Præsentation fra et dokument", d: "Gør et langt dokument til 6 slides.", area: "Møder", min: 12, roles: ["Direktør", "Sælger"],
    prompt: "Lav en præsentation på 6 slides ud fra dette dokument. For hver slide: en titel og højst 3 punkter. Til sidst en slide med næste skridt.\n\n[Indsæt dokumentet]",
    steps: ["Kør prompten i dit AI-værktøj.", "Kopiér slides ind i jeres skabelon.", "Tilføj billeder og tal selv."], tip: "Bed om talepunkter til hver slide bagefter.",
    en: { t: "Presentation from a document", d: "Turn a long document into 6 slides.", area: "Meetings", prompt: "Create a 6-slide presentation based on this document. For each slide: a title and no more than 3 bullet points. End with a slide on next steps.\n\n[Paste the document]", steps: ["Run the prompt in your AI tool.", "Copy the slides into your template.", "Add images and figures yourself."], tip: "Ask for speaker notes for each slide afterwards." } },
  { id: "data", kind: "Prompt", t: "Find tendenser i et regneark", d: "Stil spørgsmål til dine tal i almindeligt sprog.", area: "Data", min: 5, roles: ["Direktør", "Økonomi", "Sælger"],
    prompt: "Her er et regneark med [beskriv kolonnerne]. Find de tre vigtigste tendenser, og forklar dem i almindeligt sprog. Vis resultatet i en lille tabel.", tip: "Fjern persondata, før du indsætter tal.",
    en: { t: "Find trends in a spreadsheet", d: "Ask questions about your numbers in plain language.", area: "Data", prompt: "Here's a spreadsheet with [describe the columns]. Find the three most important trends, and explain them in plain language. Show the result in a small table.", tip: "Remove personal data before you paste in numbers." } },
  { id: "kundemail", kind: "Prompt", t: "Forbedr en kundemail", d: "Gør en mail kortere, venligere og tydeligere.", area: "Mails", min: 3, roles: ["Sælger", "Kundeservice"],
    prompt: "Her er en mail, jeg vil sende til en kunde. Gør den kortere og venligere, behold alle fakta, og slut med ét tydeligt næste skridt. Højst 120 ord.\n\n[Indsæt din mail uden navne og tal]", tip: "Fortæl hvem kunden er, så rammer tonen bedre.",
    en: { t: "Improve a customer email", d: "Make an email shorter, friendlier and clearer.", area: "Email", prompt: "Here's an email I want to send to a customer. Make it shorter and friendlier, keep all the facts, and end with one clear next step. No more than 120 words.\n\n[Paste your email without names and figures]", tip: "Say who the customer is, so the tone fits better." } },
  { id: "tilbud", kind: "Prompt", t: "Første udkast til et tilbud", d: "Struktur og tekst til et tilbud, du selv retter til.", area: "Salg", min: 6, roles: ["Sælger"],
    prompt: "Skriv et første udkast til et tilbud til [type kunde] om [ydelse]. Brug afsnittene: Jeres behov, Vores løsning, Pris og vilkår, Næste skridt. Venlig og konkret tone.", tip: "Indsæt jeres egne priser selv, aldrig i prompten.",
    en: { t: "First draft of a quote", d: "Structure and text for a quote you edit yourself.", area: "Sales", prompt: "Write a first draft of a quote for [type of customer] about [service]. Use the sections: Your needs, Our solution, Price and terms, Next steps. Friendly and concrete tone.", tip: "Add your own prices yourself, never in the prompt." } },
  { id: "jobopslag", kind: "Prompt", t: "Jobopslag der skiller sig ud", d: "Et klart opslag med de rigtige krav.", area: "HR", min: 5, roles: ["HR"],
    prompt: "Skriv et jobopslag til stillingen [titel] i [afdeling]. Afsnit: Om jobbet, Det du skal lave, Det vi forventer, Det vi tilbyder. Inkluderende sprog, højst 250 ord.", tip: "Bed om at fjerne krav, der ikke er nødvendige.",
    en: { t: "A job ad that stands out", d: "A clear ad with the right requirements.", area: "HR", prompt: "Write a job ad for the position [title] in [department]. Sections: About the job, What you'll do, What we expect, What we offer. Inclusive language, no more than 250 words.", tip: "Ask it to remove requirements that aren't necessary." } },
  { id: "klage", kind: "Prompt", t: "Svar på en klage", d: "Rolig, saglig og løsningsorienteret.", area: "Kundeservice", min: 3, roles: ["Kundeservice"],
    prompt: "Hjælp mig med at svare på denne klage. Anerkend problemet, forklar kort hvad der skete, og foreslå en løsning. Rolig og venlig tone, højst 120 ord.\n\n[Indsæt klagen uden navne]", tip: "Læs svaret højt, før du sender det.",
    en: { t: "Reply to a complaint", d: "Calm, factual and solution-focused.", area: "Customer service", prompt: "Help me reply to this complaint. Acknowledge the problem, briefly explain what happened, and suggest a solution. Calm and friendly tone, no more than 120 words.\n\n[Paste the complaint without names]", tip: "Read the reply out loud before you send it." } },

  // Skills (the same three as Værktøjer on the dashboard)
  { id: "skill-referat", kind: "Skill", t: "Mødereferat", d: "Beslutninger og ansvarlige på 1 minut.", area: "Møder", roles: ALL,
    steps: ["Indsæt dine noter eller udskriften fra mødet.", "AI'en laver Beslutninger, Hvem gør hvad og Deadlines.", "Ret navne og datoer selv, og send."], tip: "Prøv den i øvemiljøet med et øvemøde, før du bruger den på et rigtigt.",
    en: { t: "Meeting minutes", d: "Decisions and owners in 1 minute.", area: "Meetings", steps: ["Paste your notes or the transcript of the meeting.", "The AI writes Decisions, Who does what and Deadlines.", "Correct names and dates yourself, and send."], tip: "Try it in the practice environment with a practice meeting before you use it on a real one." } },
  { id: "skill-ugerapport", kind: "Skill", t: "Ugerapport", d: "Fra stikord til en klar rapport.", area: "Ledelse", roles: ["Direktør", "Sælger", "Kundeservice"],
    steps: ["Skriv ugens stikord, også de halve.", "AI'en sorterer i Det gik godt, Udfordringer og Næste uge.", "Tilføj tal selv, og send fredag."], tip: "Samme opbygning hver uge gør rapporterne nemme at sammenligne.",
    en: { t: "Weekly report", d: "From bullet points to a clear report.", area: "Leadership", steps: ["Write the week's bullet points, including the half-finished ones.", "The AI sorts them into What went well, Challenges and Next week.", "Add figures yourself, and send it on Friday."], tip: "Using the same structure every week makes the reports easy to compare." } },
  { id: "skill-feedback", kind: "Skill", t: "Feedback til teamet", d: "Konkret, venlig og ligetil.", area: "Ledelse", roles: ["Direktør", "HR"],
    steps: ["Beskriv situationen uden navne.", "AI'en foreslår feedback med et konkret eksempel og et næste skridt.", "Sig det med dine egne ord."], tip: "God feedback handler om det, personen gjorde, ikke om personen.",
    en: { t: "Feedback for the team", d: "Concrete, kind and straightforward.", area: "Leadership", steps: ["Describe the situation without names.", "The AI suggests feedback with a concrete example and a next step.", "Say it in your own words."], tip: "Good feedback is about what the person did, not about the person." } },

  // Connectors (names from the sandbox catalogue; in Øvemiljø they only connect to practice data)
  { id: "c-notion", kind: "Connector", t: "Notion", d: "Noter, planer og dokumenter.", area: "Produktivitet", roles: ["Direktør", "HR"], logo: "/img/logos/notion.png",
    steps: ["Forbind Notion i dit AI-værktøj.", "Bed AI'en finde eller opsummere en side.", "Lad den skrive udkast direkte ind i Notion."], tip: "Giv kun adgang til de sider, AI'en skal bruge.",
    en: { d: "Notes, plans and documents.", area: "Productivity", steps: ["Connect Notion in your AI tool.", "Ask the AI to find or summarize a page.", "Let it write drafts directly in Notion."], tip: "Only give access to the pages the AI needs." } },
  { id: "c-fireflies", kind: "Connector", t: "Fireflies", d: "Referater af dine møder.", area: "Møder", roles: ["Direktør", "Sælger"], logo: "/img/logos/fireflies.png",
    steps: ["Forbind Fireflies.", "Spørg: Hvad blev besluttet på mødet i tirsdags?", "Få en liste over opgaver til hver deltager."], tip: "Fortæl deltagerne, at mødet optages.",
    en: { d: "Notes from your meetings.", area: "Meetings", steps: ["Connect Fireflies.", "Ask: What was decided at Tuesday's meeting?", "Get a list of tasks for each participant."], tip: "Tell the participants that the meeting is being recorded." } },
  { id: "c-gamma", kind: "Connector", t: "Gamma", d: "Præsentationer på minutter.", area: "Møder", roles: ["Direktør", "Sælger"], logo: "/img/logos/gamma.png",
    steps: ["Forbind Gamma.", "Giv AI'en dit oplæg eller dokument.", "Få et første udkast til slides, du retter til."], tip: "Start med indholdet. Designet kan altid ændres bagefter.",
    en: { d: "Presentations in minutes.", area: "Meetings", steps: ["Connect Gamma.", "Give the AI your outline or document.", "Get a first draft of slides that you edit."], tip: "Start with the content. You can always change the design afterwards." } },
  { id: "c-m365", kind: "Connector", t: "Microsoft 365", d: "Mail, kalender og filer fra Outlook, Teams og OneDrive.", area: "Produktivitet", roles: ALL,
    steps: ["Forbind Microsoft 365.", "Spørg: Hvad skal jeg nå i dag, og hvilke mails venter på svar?", "Lad AI'en skrive udkast til svarene."], tip: "AI'en ser kun det, du selv har adgang til.",
    en: { d: "Email, calendar and files from Outlook, Teams and OneDrive.", area: "Productivity", steps: ["Connect Microsoft 365.", "Ask: What do I need to get done today, and which emails are waiting for a reply?", "Let the AI draft the replies."], tip: "The AI only sees what you have access to yourself." } },

  // Sources
  { id: "k-prompt-guide", kind: "Kilde", t: "Anthropics guide til gode prompts", d: "Den officielle guide til at skrive prompts, der virker.", area: "Prompting", roles: ALL,
    url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", meta: "docs.claude.com · engelsk", tip: "Start med afsnittet om at være klar og direkte.",
    en: { t: "Anthropic's guide to good prompts", d: "The official guide to writing prompts that work.", area: "Prompting", meta: "docs.claude.com · English", tip: "Start with the section on being clear and direct." } },
  { id: "k-copilot-learn", kind: "Kilde", t: "Microsoft Learn: Skriv gode prompts til Copilot", d: "Gratis forløb fra Microsoft om prompts i Microsoft 365 Copilot.", area: "Prompting", roles: ALL,
    url: "https://learn.microsoft.com/en-us/training/paths/craft-effective-prompts-copilot-microsoft-365/", meta: "learn.microsoft.com · engelsk", tip: "Godt, hvis I bruger Copilot i Outlook og Teams.",
    en: { t: "Microsoft Learn: Write good prompts for Copilot", d: "A free course from Microsoft on prompts in Microsoft 365 Copilot.", area: "Prompting", meta: "learn.microsoft.com · English", tip: "Good if you use Copilot in Outlook and Teams." } },
  { id: "k-anthropic-learn", kind: "Kilde", t: "Anthropic Academy", d: "Gratis kurser og materialer om Claude.", area: "Læring", roles: ["Direktør", "Økonomi"],
    url: "https://www.anthropic.com/learn", meta: "anthropic.com · engelsk",
    en: { d: "Free courses and materials about Claude.", area: "Learning", meta: "anthropic.com · English" } },

  // GitHub
  { id: "g-skills", kind: "GitHub", t: "anthropics/skills", d: "Færdige skills til Claude, fx dokumenter, regneark og præsentationer.", area: "Skills", roles: ["Direktør", "Økonomi"],
    url: "https://github.com/anthropics/skills", meta: "Officielt repo fra Anthropic", tip: "Se, hvordan en skill er bygget, før I laver jeres egne.",
    en: { d: "Ready-made skills for Claude, e.g. documents, spreadsheets and presentations.", area: "Skills", meta: "Official repo from Anthropic", tip: "See how a skill is built before you make your own." } },
  { id: "g-claude-cookbooks", kind: "GitHub", t: "anthropics/claude-cookbooks", d: "Eksempler på, hvad man kan bygge med Claude.", area: "Eksempler", roles: ["Økonomi"],
    url: "https://github.com/anthropics/claude-cookbooks", meta: "Officielt repo fra Anthropic",
    en: { d: "Examples of what you can build with Claude.", area: "Examples", meta: "Official repo from Anthropic" } },
  { id: "g-openai-cookbook", kind: "GitHub", t: "openai/openai-cookbook", d: "Eksempler og vejledninger fra OpenAI.", area: "Eksempler", roles: ["Økonomi"],
    url: "https://github.com/openai/openai-cookbook", meta: "Officielt repo fra OpenAI",
    en: { d: "Examples and guides from OpenAI.", area: "Examples", meta: "Official repo from OpenAI" } },
  { id: "g-genai-beginners", kind: "GitHub", t: "microsoft/generative-ai-for-beginners", d: "Gratis begynderforløb i generativ AI fra Microsoft.", area: "Læring", roles: ALL,
    url: "https://github.com/microsoft/generative-ai-for-beginners", meta: "Officielt repo fra Microsoft",
    en: { d: "A free beginner course in generative AI from Microsoft.", area: "Learning", meta: "Official repo from Microsoft" } },

  // YouTube
  { id: "y-anthropic", kind: "YouTube", t: "Anthropics kanal", d: "Videoer om Claude, nye funktioner og eksempler fra arbejdet.", area: "Video", roles: ["Direktør"],
    url: "https://www.youtube.com/@anthropic-ai", meta: "YouTube-kanal",
    en: { t: "Anthropic's channel", d: "Videos about Claude, new features and examples from work.", meta: "YouTube channel" } },
  { id: "y-openai", kind: "YouTube", t: "OpenAIs kanal", d: "Videoer om ChatGPT og nye funktioner.", area: "Video", roles: ALL,
    url: "https://www.youtube.com/@OpenAI", meta: "YouTube-kanal",
    en: { t: "OpenAI's channel", d: "Videos about ChatGPT and new features.", meta: "YouTube channel" } },
  { id: "y-ledere", kind: "YouTube", t: "Videoer om AI for ledere", d: "En søgning på YouTube efter AI for ledere.", area: "Video", roles: ["Direktør"],
    url: "https://www.youtube.com/results?search_query=AI+for+ledere", meta: "YouTube-søgning",
    en: { t: "Videos about AI for managers", d: "A YouTube search for AI for managers.", meta: "YouTube search", url: "https://www.youtube.com/results?search_query=AI+for+managers" } },
];


/** The six boxes on /playbook; each opens /playbook/<slug> with everything of that kind. */
export interface Category { slug: string; kind: Kind; t: string; d: string; en: { t: string; d: string } }
export const CATEGORIES: Category[] = [
  { slug: "prompts", kind: "Prompt", t: "Prompts", d: "Færdige prompts, du kopierer og bruger med det samme.",
    en: { t: "Prompts", d: "Ready-made prompts you copy and use right away." } },
  { slug: "skills", kind: "Skill", t: "Skills", d: "Faste arbejdsgange, AI'en kan gøre for dig igen og igen.",
    en: { t: "Skills", d: "Set workflows the AI can do for you again and again." } },
  { slug: "connectors", kind: "Connector", t: "Connectors", d: "Forbind AI til de værktøjer, du allerede bruger.",
    en: { t: "Connectors", d: "Connect AI to the tools you already use." } },
  { slug: "nyheder", kind: "Nyhed", t: "AI-nyheder", d: "Det nye i ChatGPT, Claude og Copilot, der betyder noget for dit arbejde.",
    en: { t: "AI news", d: "What's new in ChatGPT, Claude and Copilot that matters for your work." } },
  { slug: "github", kind: "GitHub", t: "GitHub", d: "Repos med skills, eksempler og gratis forløb.",
    en: { t: "GitHub", d: "Repos with skills, examples and free courses." } },
  { slug: "youtube", kind: "YouTube", t: "YouTube", d: "Kanaler og videoer, der viser det i praksis.",
    en: { t: "YouTube", d: "Channels and videos that show it in practice." } },
];
/** A category's title and description in the given language. */
export const categoryText = (c: Category, locale: Locale) => (locale === "en" ? c.en : { t: c.t, d: c.d });
export const categoryOf = (k: Kind) => CATEGORIES.find((c) => c.kind === k);
export const findCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
