import type { LessonFlow, PracticeExercise } from "@/lib/schemas/course";

// Pure helpers for lesson flow v2, shared by server and client (no secrets, no I/O).

export const LEARN_FORMATS = ["read", "watch", "listen"] as const;
export type LearnFormat = (typeof LEARN_FORMATS)[number];
export const READ_DEPTHS = ["bullets", "short", "long"] as const;
export type ReadDepth = (typeof READ_DEPTHS)[number];

/** The role hook for the learner's job role (Membership.jobRole), with `default` as the fallback. */
export function roleHookFor(flow: Pick<LessonFlow, "roleHooks">, jobRole: string | null | undefined): string {
  const hooks = flow.roleHooks as Record<string, string | undefined>;
  return (jobRole && hooks[jobRole]) || flow.roleHooks.default;
}

/** Text read aloud in Hør: `audio` if given, else the short version. One entry per sentence for highlighting. */
export function audioSentences(flow: Pick<LessonFlow, "audio" | "content">): string[] {
  const paras = flow.audio ?? flow.content.short;
  return paras.flatMap((p) => p.match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [p]);
}

/** A part counts once it has a few real characters. */
const filled = (s: string | undefined) => (s ?? "").replace(/\s+/g, " ").trim().length >= 3;

export interface PracticeEvaluation {
  /** Part id → present in the prompt. */
  met: Record<string, boolean>;
  /** "Promptstyrke X/N". */
  strength: number;
  of: number;
  /** Required parts that are missing, in exercise order. */
  missing: string[];
  /** The prompt has every required part (the send count is checked separately). */
  complete: boolean;
}

export function evaluatePractice(ex: Pick<PracticeExercise, "parts" | "requiredParts">, parts: Record<string, string>): PracticeEvaluation {
  const met = Object.fromEntries(ex.parts.map((p) => [p.id, filled(parts[p.id])]));
  const missing = ex.requiredParts.filter((r) => !met[r]);
  return { met, strength: Object.values(met).filter(Boolean).length, of: ex.parts.length, missing, complete: missing.length === 0 };
}

/** The prompt as one text, in the exercise's part order. */
export function assemblePrompt(ex: Pick<PracticeExercise, "parts">, parts: Record<string, string>): string {
  return ex.parts.map((p) => (parts[p.id] ?? "").trim()).filter(Boolean).join(" ");
}

/** Can the learner leave Prøv? Exercise criterion: required parts in a sent prompt and at least minSends sends. */
export function practiceDone(ex: Pick<PracticeExercise, "minSends">, state: { sends: number; passedOnce: boolean }): boolean {
  return state.sends >= ex.minSends && state.passedOnce;
}
