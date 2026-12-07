import { z } from "zod";

// Forløb content (content/forloeb/forloeb.json). Text is used exactly as written there; this schema only checks shape.

export const courseStatusSchema = z.enum(["klar", "kommer-snart"]);
export type CourseStatusJson = z.infer<typeof courseStatusSchema>;

export const tryItSchema = z.discriminatedUnion("where", [
  z.object({ where: z.literal("oevemiljoe"), text: z.string().min(1), prefill: z.string().min(1).max(1000), fallbackText: z.string().min(1) }),
  z.object({ where: z.literal("tool"), text: z.string().min(1), prefill: z.null() }),
  z.object({ where: z.literal("offline"), text: z.string().min(1), prefill: z.null() }),
]);
export type TryIt = z.infer<typeof tryItSchema>;

export const quizSchema = z
  .object({
    question: z.string().min(1),
    options: z.array(z.string().min(1)).length(3),
    correctIndex: z.number().int().min(0).max(2),
  })
  .strict();

// ─── Lesson flow v2 (Marco 2026-12-06): Lær → Prøv → Quiz → Gennemført ─────────────────────────────────────────────
// Optional `flow` on a lesson's content. Lessons without it keep the older lesson page unchanged.

/** Role hooks keyed by Membership.jobRole, plus `default` as the fallback. */
export const roleHooksSchema = z
  .object({
    default: z.string().min(1),
    SALES: z.string().min(1).optional(),
    HR: z.string().min(1).optional(),
    FINANCE: z.string().min(1).optional(),
    CUSTOMER_SERVICE: z.string().min(1).optional(),
    LEADERSHIP: z.string().min(1).optional(),
    OPERATIONS: z.string().min(1).optional(),
    OTHER: z.string().min(1).optional(),
  })
  .strict();

/** One practice exercise (spec 2, Prøv). Generic: a new exercise is new config, not new code. */
export const practiceExerciseSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    kind: z.literal("prompt-builder"),
    instruction: z.string().min(1),
    /** The prompt parts the learner builds with chips. `example` is what the chip inserts (editable). */
    parts: z
      .array(z.object({ id: z.string().regex(/^[a-z]+$/), label: z.string().min(1), example: z.string().min(1), help: z.string().min(1) }).strict())
      .min(1)
      .max(5),
    /** Evaluation: these parts must be in the sent prompt, and at least `minSends` prompts must be sent. */
    requiredParts: z.array(z.string()).min(1),
    minSends: z.number().int().min(1).default(1),
    /** Why the Continue button is blocked, shown in the bottom bar. */
    blockedReason: z.string().min(1),
    /** System prompt for the practice model (after the shared safety rules). */
    systemPrompt: z.string().min(1),
    /** Hard-coded answers if the AI call fails: generic (parts missing) and good (all required parts). */
    fallback: z.object({ generic: z.string().min(1), good: z.string().min(1) }).strict(),
    /** Miwa's tip per missing part ("Lidt generisk. Tilføj en rolle.") and her line when it is right. */
    tips: z.record(z.string(), z.string().min(1)),
    success: z.string().min(1),
  })
  .strict()
  .refine((p) => p.requiredParts.every((r) => p.parts.some((x) => x.id === r)), { message: "requiredParts must name parts" });
export type PracticeExercise = z.infer<typeof practiceExerciseSchema>;

export const flowQuizQuestionSchema = z
  .object({
    question: z.string().min(1),
    options: z.array(z.string().min(1)).min(2).max(4),
    correctIndex: z.number().int().min(0).max(3),
    /** Shown on a wrong answer; points back to the exercise. */
    explanation: z.string().min(1),
  })
  .strict()
  .refine((q) => q.correctIndex < q.options.length, { message: "correctIndex out of range" });
export type FlowQuizQuestion = z.infer<typeof flowQuizQuestionSchema>;

export const lessonFlowSchema = z
  .object({
    roleHooks: roleHooksSchema,
    /** The same content in three depths: bullets (Punktform), short (Kort, default), long (Grundig). */
    content: z.object({ bullets: z.array(z.string().min(1)).min(1), short: z.array(z.string().min(1)).min(1), long: z.array(z.string().min(1)).min(1) }).strict(),
    /** Text for Hør (read aloud). Derived from `short` when missing. */
    audio: z.array(z.string().min(1)).optional(),
    video: z
      .object({
        url: z.string().min(1).nullable(),
        captions: z.string().min(1).nullable(),
        chapters: z.array(z.object({ at: z.number().int().min(0), title: z.string().min(1) }).strict()),
        transcript: z.array(z.string().min(1)).min(1),
      })
      .strict()
      .optional(),
    tutorLines: z
      .object({
        learn: z.string().min(1),
        practice: z.string().min(1),
        quiz: z.string().min(1),
        done: z.string().min(1),
        wrong: z.string().min(1),
        right: z.string().min(1),
        formatSwitch: z.string().min(1).optional(),
      })
      .strict(),
    practice: practiceExerciseSchema,
    quiz: z.array(flowQuizQuestionSchema).min(1).max(3),
  })
  .strict();
export type LessonFlow = z.infer<typeof lessonFlowSchema>;

export const lessonContentSchema = z
  .object({
    know: z.array(z.string().min(1)).min(1),
    tryIt: tryItSchema,
    quiz: quizSchema,
    flow: lessonFlowSchema.optional(),
  })
  .strict();
export type LessonContent = z.infer<typeof lessonContentSchema>;

const lessonSchema = z
  .object({
    id: z.string().regex(/^[a-z]+-l\d{2}-\d{2}$/),
    nr: z.string().regex(/^\d+\.\d+$/),
    title: z.string().min(1),
    minutes: z.number().int().positive(),
    badges: z.array(z.string().min(1)),
    status: courseStatusSchema,
    content: lessonContentSchema.optional(),
  })
  .strict()
  // A lesson that can be opened must have its text, exercise and check question.
  .refine((l) => l.status !== "klar" || l.content !== undefined, { message: "lesson with status klar needs content" });

const moduleSchema = z
  .object({
    id: z.string().regex(/^[a-z]+-m\d{2}$/),
    nr: z.number().int().positive(),
    title: z.string().min(1),
    description: z.string().min(1),
    status: courseStatusSchema,
    /** Mission in real work after the module (lesson flow v2). */
    mission: z.lazy(() => missionSchema).optional(),
    /** "<lessonId>#<question index>" — questions for the review three days after the module. */
    reviewQuestionIds: z.array(z.string().regex(/^[a-z]+-l\d{2}-\d{2}#\d$/)).optional(),
    lessons: z.array(lessonSchema).min(1),
  })
  .strict();

const testSchema = z
  .object({
    id: z.string().regex(/^[a-z]+-t\d$/),
    title: z.string().min(1),
    description: z.string().min(1),
    minutes: z.number().int().positive(),
    passPercent: z.number().int().min(1).max(100),
    status: courseStatusSchema,
  })
  .strict();

const levelSchema = z
  .object({
    id: z.string().regex(/^[a-z]+-n\d$/),
    nr: z.number().int().positive(),
    name: z.string().min(1),
    title: z.string().min(1),
    outcome: z.string().min(1),
    test: testSchema,
    modules: z.array(moduleSchema).min(1),
  })
  .strict();

export const courseTrackSchema = z
  .object({
    id: z.enum(["chatgpt", "claude", "copilot"]),
    toolName: z.string().min(1),
    toolUrl: z.url(),
    headline: z.string().min(1),
    disclaimer: z.string().min(1),
    status: courseStatusSchema,
    levels: z.array(levelSchema).min(1),
  })
  .strict();

export const missionSchema = z
  .object({
    title: z.string().min(1),
    description: z.string().min(1),
    /** Pre-filled time-saved estimate in minutes (one of 0, 5, 15, 30, 60). */
    minutesSaved: z.union([z.literal(0), z.literal(5), z.literal(15), z.literal(30), z.literal(60)]),
    xp: z.number().int().min(30).max(50),
  })
  .strict();
export type Mission = z.infer<typeof missionSchema>;

export const courseFileSchema = z.object({ tracks: z.array(courseTrackSchema).min(1) }).strict();
export type CourseFile = z.infer<typeof courseFileSchema>;
export type CourseTrackJson = z.infer<typeof courseTrackSchema>;
