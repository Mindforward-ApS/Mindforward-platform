// The id a lesson is saved under (progress, quiz). It is "<course>-<module>-<lesson>", and it must never change once
// learners can finish the lesson: both the database and the browser copy hold it, and the browser sends its copy back.
// So when lessons are put in front of others, the old ones keep their id and only their number (and address) moves.

/** Forstå AI module 1 (Marco 2026-12-30): two new lessons came first, so the old 1.1–1.3 are now 1.3–1.5. */
const MOVED: Readonly<Record<string, string>> = {
  "forstaa-ai 1.1": "forstaa-ai-1-4",
  "forstaa-ai 1.2": "forstaa-ai-1-5",
  "forstaa-ai 1.3": "forstaa-ai-1-1",
  "forstaa-ai 1.4": "forstaa-ai-1-2",
  "forstaa-ai 1.5": "forstaa-ai-1-3",
};

/** ("chatgpt", "2.3") → "chatgpt-2-3". */
export const lessonIdFor = (slug: string, nr: string): string => MOVED[`${slug} ${nr}`] ?? `${slug}-${nr.replace(".", "-")}`;
