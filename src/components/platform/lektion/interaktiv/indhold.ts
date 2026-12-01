// Example lesson for the interactive-lesson design (Marco's spec 2026-12-01, "Eksempelindhold til skærmene").
// Course ChatGPT, role sælger. The tutor is Sofia (Marco: not Miwa). No AI yet: the assistant's answers and Sofia's
// assessments below are example responses, chosen by simple rules in the page until the real model calls exist.

export const LEKTION = {
  course: "ChatGPT",
  module: "Modul 1",
  nr: 2,
  title: "Giv AI'en den kontekst, den mangler",
  minutes: 8,
  learner: "Nicholas",
  intro: "Hej Nicholas. I dag lærer du, hvorfor ChatGPT svarer generelt, når du spørger generelt, og hvad du gør ved det. Det tager cirka otte minutter.",
  video: { title: "Hvorfor kontekst ændrer svaret", seconds: 130, updated: "1. december 2026", poster: "/img/kurser/team.jpg" },
  summary:
    "ChatGPT ved ikke, hvem du er, hvem du skriver til, eller hvad du vil opnå. Jo mere af det du fortæller, jo mere brugbart bliver svaret. Tre ting gør den største forskel: hvem modtageren er, hvad du vil have ud af det, og hvilket format du skal bruge.",
  // Danish subtitles (example cues, seconds).
  captions: [
    { at: 0, text: "Når du spørger generelt, svarer ChatGPT generelt." },
    { at: 12, text: "Den ved ikke, hvem du skriver til, eller hvad du vil opnå." },
    { at: 30, text: "Fortæl den, hvem modtageren er." },
    { at: 52, text: "Fortæl den, hvad du vil have ud af det." },
    { at: 74, text: "Og fortæl den, hvilket format du skal bruge." },
    { at: 98, text: "Så får du et svar, du kan bruge med det samme." },
  ],
  task: {
    own: "Du skrev, at du bruger meget tid på opfølgning efter møder. Tag et møde, du har haft for nylig, og få ChatGPT til at skrive en opfølgningsmail. Husk at fjerne navne og tal.",
    case: "Eksempel-case: Du er sælger hos en leverandør af emballage. I går havde du møde med indkøbschefen i en mellemstor produktionsvirksomhed om levering og pris. Få ChatGPT til at skrive opfølgningsmailen.",
  },
  hints: [
    "Hvem er kunden, og hvad talte I om?",
    "En god prompt fortæller, hvem modtageren er, hvad I talte om, og hvad du vil opnå. Bed også om længde og tone.",
    "Skriv en kort opfølgningsmail til en indkøbschef i en mellemstor produktionsvirksomhed. Vi talte om levering på seks uger, og hun var i tvivl om prisen. Målet er et nyt møde i næste uge. Uformel tone, højst 120 ord.",
  ],
  criteria: [
    { id: "modtager", label: "Hvem modtageren er" },
    { id: "maal", label: "Hvad du vil opnå" },
    { id: "format", label: "Format eller længde" },
  ],
  wrapUp: "Godt arbejde. I næste lektion lærer du at styre formatet, så du får en punktliste, når du vil have en punktliste.",
  next: { title: "Styr formatet", minutes: 7 },
};

export type Outcome = "loest" | "naesten" | "proev_igen";

export interface Assessment {
  outcome: Outcome;
  met: Record<string, boolean>;
  good: string;
  improve: string;
  suggestion: string;
}

const has = (t: string, re: RegExp) => re.test(t.toLowerCase());

/** Example assessment until Sofia's real model call exists: which of the three criteria the latest prompt covers. */
export function assess(prompt: string): Assessment {
  const met = {
    modtager: has(prompt, /indkøbschef|chef|direktør|kunde i|kunden er|virksomhed|modtager|leder/),
    maal: has(prompt, /møde|næste skridt|mål|vil have|opnå|aftale|tilbud/),
    format: has(prompt, /ord|kort|tone|punkt|format|længde|uformel|formel/),
  };
  const n = Object.values(met).filter(Boolean).length;
  if (n === 3)
    return { outcome: "loest", met, good: "Du fortalte, hvem modtageren er, hvad I talte om, og hvad du vil opnå, og derfor fik du en mail, du kan sende næsten uændret.", improve: "", suggestion: "Næste gang kan du også bede om to forslag til emnelinje." };
  if (n === 2) {
    const miss = !met.modtager ? "hvem modtageren er" : !met.maal ? "hvad du vil opnå med mailen" : "hvor lang mailen skal være, og hvilken tone den skal have";
    return { outcome: "naesten", met, good: "Du gav ChatGPT det meste af det, den skal bruge, og svaret er tæt på at kunne sendes.", improve: `Der mangler ${miss}.`, suggestion: `Tilføj ${miss}, og bed om en ny version.` };
  }
  return { outcome: "proev_igen", met, good: "Du kom godt i gang og fik et første udkast.", improve: "Svaret blev generelt, fordi ChatGPT ikke ved, hvem kunden er, eller hvad du vil opnå.", suggestion: "Prøv at tilføje, hvem du skriver til, og hvad næste skridt skal være." };
}

/** Example assistant answers ("Øvemodel"): generic for a vague prompt, specific when the prompt gives context. */
export function assistantAnswer(prompt: string): string {
  const a = assess(prompt);
  if (a.outcome === "proev_igen")
    return "Emne: Tak for mødet\n\nKære [Navn],\n\nTak for et godt møde i dag. Det var dejligt at høre mere om jeres behov, og vi ser frem til et godt samarbejde.\n\nHvis du har spørgsmål, er du altid velkommen til at kontakte mig.\n\nMed venlig hilsen\n[Dit navn]";
  return "Emne: Tak for i går, og et forslag til næste skridt\n\nHej,\n\nTak for en god snak i går. Som aftalt kan vi levere på seks uger, og jeg forstår godt, at prisen skal give mening for jer.\n\nJeg vil gerne vise, hvordan prisen hænger sammen med leveringssikkerheden. Har du 30 minutter i næste uge, fx tirsdag eller torsdag?\n\nGod dag\n[Dit navn]";
}

/** A CPR-like number (ddmmyy-xxxx). Sofia warns; it is never sent. */
export const looksLikeCpr = (t: string) => /\b\d{6}-?\d{4}\b/.test(t);

export const MAX_MESSAGES = 15;
