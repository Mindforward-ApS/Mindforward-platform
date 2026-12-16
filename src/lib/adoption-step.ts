// The weekly AI-adoption check-in (Marco 2026-12-10; moved from the sidebar into Til dig on 2026-12-16): four questions
// once a week, companies only. Pure helpers shared by the dashboard row and its tests.

export type AdoptionUsage = "OFTEN" | "ONCE" | "NOT_YET";

/** This week's answers so far (what the server knows; the free text itself never leaves the server). */
export interface AdoptionWeek {
  thisWeek: AdoptionUsage | null;
  applied: "YES" | "SOME" | "NO" | null;
  learnedNew: "MANY" | "ONE" | "NONE" | null;
  hasNote: boolean;
}

/** 0–2: the three choice questions, 3: the short free text, "done": nothing more this week. */
export type AdoptionStep = 0 | 1 | 2 | 3 | "done";

/** The answer values per choice step; the question and choice texts are t.app.adoption.steps (same order). */
export const ADOPTION_CHOICES = [["OFTEN", "ONCE", "NOT_YET"], ["YES", "SOME", "NO"], ["MANY", "ONE", "NONE"]] as const;

/** Where this week's check-in stands. "Ikke endnu" to the first question ends it. */
export function adoptionStep(a: AdoptionWeek): AdoptionStep {
  if (a.thisWeek === null) return 0;
  if (a.thisWeek === "NOT_YET") return "done";
  if (a.applied === null) return 1;
  if (a.learnedNew === null) return 2;
  if (!a.hasNote) return 3;
  return "done";
}

/** The step after answering `value` on `step`. */
export function nextAdoptionStep(step: AdoptionStep, value?: string): AdoptionStep {
  if (step === 0) return value === "NOT_YET" ? "done" : 1;
  if (step === 1) return 2;
  if (step === 2) return 3;
  return "done";
}

/** The row shows in Til dig for companies only, and only while this week's check-in is not finished. */
export function showAdoptionRow(isBusiness: boolean, a: AdoptionWeek | null): boolean {
  return isBusiness && a !== null && adoptionStep(a) !== "done";
}
