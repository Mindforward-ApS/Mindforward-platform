import { z } from "zod";

// Niveau-eksamen (Marco 2026-12-14): one exam per tool course and level. The question bank and the written task live in
// content/kurser/kilde/eksamen/<slug>.json and are loaded by src/server/kurser/eksamen.ts (not by kurser:import).

/** A lesson reference: "<course slug>-<module>-<lesson>", e.g. "chatgpt-2-3" or "forstaa-ai-1-2". By number, not by saved id
 *  (they differ in Forstå AI module 1, see src/lib/kurser-lektion-id.ts). */
export const LESSON_REF = /^(forstaa-ai|chatgpt|claude|copilot)-(\d+)-(\d+)$/;

export const examQuestionSchema = z
  .object({
    question: z.string().min(10),
    options: z.array(z.string().min(1)).min(3).max(4),
    correctIndex: z.number().int().min(0).max(3),
    explanation: z.string().min(1),
    lesson: z.string().regex(LESSON_REF),
  })
  .strict()
  .refine((q) => q.correctIndex < q.options.length, { message: "correctIndex out of range" });
export type ExamQuestion = z.infer<typeof examQuestionSchema>;

export const examCriterionSchema = z.object({ id: z.string().regex(/^[a-z0-9_]+$/), text: z.string().min(1), must: z.boolean() }).strict();

export const examTaskSchema = z
  .object({
    title: z.string().min(1),
    own: z.string().min(10),
    example: z.string().min(10),
    /** Optional role variants of the example, like the lessons' (Marco 2026-12-15): shown to learners with that role. */
    roles: z.object({ salg: z.string().min(10).nullable(), marketing: z.string().min(10).nullable(), oekonomi: z.string().min(10).nullable() }).partial().strict().optional(),
    criteria: z.array(examCriterionSchema).min(2).max(6),
  })
  .strict()
  .refine((t) => t.criteria.some((c) => c.must), { message: "at least one must-criterion" })
  .refine((t) => new Set(t.criteria.map((c) => c.id)).size === t.criteria.length, { message: "duplicate criterion id" });
export type ExamTask = z.infer<typeof examTaskSchema>;

export const examLevelSchema = z
  // A level may hold fewer questions than an attempt needs while its lessons are being written: the exam then shows
  // "opens later" (examMetas needs EXAM_QUESTIONS questions on open lessons), and the bank stays valid.
  .object({ level: z.number().int().min(1).max(5), questions: z.array(examQuestionSchema).min(1), task: examTaskSchema })
  .strict();

export const examFileSchema = z
  .object({ slug: z.enum(["chatgpt", "claude", "copilot"]), levels: z.array(examLevelSchema).min(1) })
  .strict()
  .refine((f) => new Set(f.levels.map((l) => l.level)).size === f.levels.length, { message: "duplicate level" });
export type ExamFile = z.infer<typeof examFileSchema>;
