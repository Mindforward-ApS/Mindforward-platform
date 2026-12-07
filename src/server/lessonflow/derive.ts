import "server-only";
import type { LessonFlow } from "@/lib/schemas/course";

// Every lesson on Kurser uses the four-step flow (Marco 2026-12-06: "det skal du lave på alle sammen"). Lessons that do
// not have their own `flow` yet get one built from what they already have: the text (know), the exercise (tryIt) and
// the check question. Hand-written flows (like claude-l02-01) always win.

export interface LessonBasics {
  title: string;
  toolName: string;
  know: string[];
  /** The exercise text; `prefill` is a ready prompt to start from (øvemiljø lessons). */
  tryIt: { text: string; prefill?: string | null };
  quiz: { question: string; options: string[]; correctIndex: number };
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function deriveFlow(b: LessonBasics): LessonFlow {
  const tool = b.toolName;
  const short = b.know.length > 1 ? [b.know.slice(0, Math.ceil(b.know.length / 2)).join(" "), b.know.slice(Math.ceil(b.know.length / 2)).join(" ")] : b.know;
  return {
    roleHooks: {
      default: `For dig: ${tool} gør dine daglige opgaver hurtigere, når du ved, hvordan du bruger det.`,
      SALES: `For dig som sælger: hurtigere tilbud, opfølgninger og mails med ${tool}.`,
      HR: `For dig i HR: opslag, svar og vejledninger med ${tool}, der rammer tonen første gang.`,
      FINANCE: `For dig i økonomi: tal og forklaringer med ${tool}, som andre forstår.`,
      CUSTOMER_SERVICE: `For dig i kundeservice: venlige og præcise svar til kunder med ${tool}.`,
      LEADERSHIP: `For dig som leder: klare beskeder og beslutningsoplæg med ${tool} på kortere tid.`,
      OPERATIONS: `For dig i drift: tjeklister og vejledninger med ${tool}, der er lige til at bruge.`,
    },
    content: {
      bullets: b.know,
      short,
      long: [...b.know, `Prøv det selv bagefter: ${b.tryIt.text}`],
    },
    tutorLines: {
      learn: "Vælg den måde, du lærer bedst på. Du kan skifte når som helst.",
      practice: "Nu prøver du selv. Skriv din opgave, og send den.",
      quiz: "Tag den med ro. Der er ingen tid, og du kan prøve igen.",
      done: `Godt gået! Nu ved du mere om ${lower(b.title).replace(/\?$/, "")}.`,
      wrong: "Ikke helt. Tænk på det, du lige har lært, og prøv igen.",
      right: "Rigtigt!",
      formatSwitch: "Godt valg. Indholdet er det samme.",
    },
    practice: {
      id: "opgave",
      kind: "prompt-builder",
      instruction: b.tryIt.text,
      parts: [
        { id: "role", label: "Rolle", example: "Du er min erfarne kollega.", help: "Hvem skal AI'en være?" },
        { id: "task", label: "Opgave", example: b.tryIt.prefill?.trim() || b.tryIt.text, help: "Hvad skal den gøre?" },
        { id: "format", label: "Format", example: "Svar kort, højst fem linjer.", help: "Hvordan skal svaret se ud?" },
      ],
      requiredParts: ["task"],
      minSends: 1,
      blockedReason: "Skriv din opgave, og send den",
      systemPrompt: `Lektionen hedder "${b.title}" og handler om ${tool}. Svar på elevens prompt, som en hjælpsom assistent ville, kort og brugbart. Har prompten et format, så følg det præcist. Højst 150 ord.`,
      fallback: {
        generic: "Her er et første forslag:\n\n1. Start med det vigtigste.\n2. Gør det konkret for din situation.\n3. Afslut med et næste skridt.\n\nFortæl mig, hvem det er til, og hvordan svaret skal se ud, så gør jeg det mere præcist.",
        good: "Her er et kort, brugbart udkast efter dit format:\n\n1. Det vigtigste først.\n2. Konkret og til den, du nævnte.\n3. Et tydeligt næste skridt.\n\n(Eksempelsvar. Når AI er slået til, skriver Øvemodel det færdige svar her.)",
      },
      tips: {
        role: "Næste gang kan du give den en rolle, så bliver svaret endnu mere præcist.",
        task: "Skriv, hvad den skal gøre.",
        format: "Tilføj et format, fx fem linjer, så bliver svaret kortere.",
      },
      success: "Flot! Du har prøvet det selv.",
    },
    quiz: [{ ...b.quiz, explanation: "Kig på det, du lige har lært i Lær, og prøv igen." }],
  };
}
