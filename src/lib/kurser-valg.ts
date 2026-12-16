// Answers the learner picks in KLIK SELV (fx "Hvilket abonnement har du?", Copilot 1.2 "Har du licens?"). Saved in
// kursus_fremdrift as "valg:<lesson id>.<block>-<step>.<answer>" by the lesson's own server action (one answer per step,
// replaced when the learner changes it). The general progress save never accepts these items. Pure helpers, no server imports.

const SLUG_MAP: Record<string, string> = { æ: "ae", ø: "oe", å: "aa" };

/** "Ved ikke endnu" → "ved-ikke-endnu". */
export const choiceSlug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[æøå]/g, (c) => SLUG_MAP[c] ?? c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

export const stepKey = (block: number, step: number) => `${block}-${step}`;
export const choicePrefix = (lessonId: string, key: string) => `valg:${lessonId}.${key}.`;
export const choiceItem = (lessonId: string, key: string, answer: string) => `${choicePrefix(lessonId, key)}${choiceSlug(answer)}`;
export const CHOICE_ITEM = /^valg:[a-z0-9-]{1,40}\.\d{1,2}-\d{1,2}\.[a-z0-9-]{1,40}$/;

/** The saved answers of one lesson: step key → answer slug (the latest one wins). */
export function savedChoices(lessonId: string, items: readonly string[]): Record<string, string> {
  const out: Record<string, string> = {};
  const head = `valg:${lessonId}.`;
  for (const it of items) {
    if (!it.startsWith(head) || !CHOICE_ITEM.test(it)) continue;
    const [key, answer] = it.slice(head.length).split(".");
    if (key && answer) out[key] = answer;
  }
  return out;
}

/** Copilot licence (lesson copilot-1-2, the step with "Med licens"): "med", "uden", "ved-ikke" or null (not answered). */
export type Licence = "med" | "uden" | "ved-ikke" | null;
export function licenceOf(answerSlug: string | undefined): Licence {
  if (!answerSlug) return null;
  if (answerSlug.startsWith("med")) return "med";
  if (answerSlug.startsWith("uden")) return "uden";
  // English answers ("With a license", "Without a license"); "without" first, it also starts with "with".
  if (answerSlug.startsWith("without")) return "uden";
  if (answerSlug.startsWith("with")) return "med";
  return "ved-ikke";
}

/** "Prøv selv" click simulation result: "klik:<lesson id>.<outcome>.<misses per step>.t<seconds>", one per lesson
 *  (the latest run replaces the earlier one). Written by the lesson's own server action, never by the general save. */
export type KlikOutcome = "selv" | "hint" | "loesning";
export const klikPrefix = (lessonId: string) => `klik:${lessonId}.`;
export const KLIK_ITEM = /^klik:[a-z0-9-]{1,40}\.(selv|hint|loesning)\.\d{1,2}(-\d{1,2}){0,39}\.t\d{1,5}$/;
export const klikItem = (lessonId: string, outcome: KlikOutcome, misses: readonly number[], secs: number) =>
  `${klikPrefix(lessonId)}${outcome}.${(misses.length ? misses : [0]).map((m) => Math.max(0, Math.min(99, Math.round(m)))).join("-")}.t${Math.max(0, Math.min(99999, Math.round(secs)))}`;

/** The saved click-simulation result of a lesson, read back from its item (null when there is none), so a learner who
 *  leaves the lesson keeps Prøv done (FEJLLISTE 23). */
export function savedKlik(lessonId: string, items: readonly string[]): { outcome: KlikOutcome; misses: number[]; secs: number } | null {
  const item = [...items].reverse().find((i) => i.startsWith(klikPrefix(lessonId)) && KLIK_ITEM.test(i));
  if (!item) return null;
  const [outcome, misses, t] = item.slice(klikPrefix(lessonId).length).split(".") as [KlikOutcome, string, string];
  return { outcome, misses: misses.split("-").map(Number), secs: Number(t.slice(1)) };
}
