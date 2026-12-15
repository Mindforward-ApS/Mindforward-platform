// Example answers and assessments for the lesson flow in Kurser (Marco 2026-12-01: "det er sådan vores kurser skal
// være" — the Sofia flow inside the current Kurser lesson design). No AI yet; general rules that fit any prompt task.
import { format, type Messages } from "@/lib/i18n";
import type { Assessment } from "./indhold";

/** The fallback texts in the learner's language (t.learn.old.fallback). The rules still read Danish prompts. */
type Texts = Messages["learn"]["old"]["fallback"];

const has = (t: string, re: RegExp) => re.test(t.toLowerCase());

export const CRITERIA = [
  { id: "modtager", label: "Hvem det er til" },
  { id: "maal", label: "Hvad du vil opnå" },
  { id: "format", label: "Format eller længde" },
];

export function assessPrompt(prompt: string, t: Texts): Assessment {
  const met = {
    modtager: has(prompt, /til (en|min|vores|kunde|kollega|chef|team)|chef|kunde|kollega|leder|modtager|målgruppe|medarbejder|team/),
    maal: has(prompt, /mål|så (de|han|hun|vi)|for at|vil have|opnå|næste skridt|møde|beslut|aftale/),
    format: has(prompt, /ord|kort|tone|punkt|liste|tabel|format|længde|linjer|afsnit|uformel|formel/),
  };
  const n = Object.values(met).filter(Boolean).length;
  if (n === 3) return { outcome: "loest", met, good: t.solvedGood, improve: "", suggestion: t.solvedSuggestion };
  if (n === 2) {
    const miss = !met.modtager ? t.missModtager : !met.maal ? t.missMaal : t.missFormat;
    return { outcome: "naesten", met, good: t.almostGood, improve: format(t.almostImprove, { miss }), suggestion: format(t.almostSuggestion, { miss }) };
  }
  return { outcome: "proev_igen", met, good: t.retryGood, improve: t.retryImprove, suggestion: t.retrySuggestion };
}

export function assistantReply(prompt: string, t: Texts): string {
  if (assessPrompt(prompt, t).outcome === "proev_igen") return t.genericReply;
  return format(t.draftReply, { prompt: prompt.replace(/^(skriv|lav|giv|bed om)\s+/i, "").replace(/\.$/, "") });
}
