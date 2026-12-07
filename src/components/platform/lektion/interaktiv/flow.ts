// Example answers and assessments for the lesson flow in Kurser (Marco 2026-12-01: "det er sådan vores kurser skal
// være" — the Sofia flow inside the current Kurser lesson design). No AI yet; general rules that fit any prompt task.
import type { Assessment } from "./indhold";

const has = (t: string, re: RegExp) => re.test(t.toLowerCase());

export const CRITERIA = [
  { id: "modtager", label: "Hvem det er til" },
  { id: "maal", label: "Hvad du vil opnå" },
  { id: "format", label: "Format eller længde" },
];

export function assessPrompt(prompt: string): Assessment {
  const met = {
    modtager: has(prompt, /til (en|min|vores|kunde|kollega|chef|team)|chef|kunde|kollega|leder|modtager|målgruppe|medarbejder|team/),
    maal: has(prompt, /mål|så (de|han|hun|vi)|for at|vil have|opnå|næste skridt|møde|beslut|aftale/),
    format: has(prompt, /ord|kort|tone|punkt|liste|tabel|format|længde|linjer|afsnit|uformel|formel/),
  };
  const n = Object.values(met).filter(Boolean).length;
  if (n === 3) return { outcome: "loest", met, good: "Du fortalte, hvem det er til, hvad du vil opnå, og hvilket format du skal bruge. Derfor fik du et svar, du kan bruge næsten uændret.", improve: "", suggestion: "Næste gang kan du bede om to versioner at vælge imellem." };
  if (n === 2) {
    const miss = !met.modtager ? "hvem det er til" : !met.maal ? "hvad du vil opnå" : "hvilket format eller hvor langt det skal være";
    return { outcome: "naesten", met, good: "Du gav det meste af den kontekst, der skal til.", improve: `Der mangler ${miss}.`, suggestion: `Tilføj ${miss}, og bed om en ny version.` };
  }
  return { outcome: "proev_igen", met, good: "Du kom godt i gang.", improve: "Svaret blev generelt, fordi der mangler kontekst.", suggestion: "Prøv at tilføje, hvem det er til, og hvad du vil opnå." };
}

export function assistantReply(prompt: string): string {
  if (assessPrompt(prompt).outcome === "proev_igen")
    return "Her er et generelt forslag:\n\n1. Start med en kort indledning.\n2. Forklar hovedpointen.\n3. Afslut med et næste skridt.\n\nFortæl mig gerne mere om, hvem det er til, og hvad du vil opnå, så kan jeg gøre det mere præcist.";
  return `Her er et udkast, der bygger på det, du har skrevet:\n\n${prompt.replace(/^(skriv|lav|giv|bed om)\s+/i, "").replace(/\.$/, "")}.\n\n1. En kort indledning, der siger, hvad det handler om.\n2. De vigtigste punkter, skrevet til den, du nævnte.\n3. Et tydeligt næste skridt.\n\n(Eksempelsvar. Når AI er slået til, skriver Øvemodel det færdige svar her.)`;
}
