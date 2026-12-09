import { z } from "zod";

// Kurserne fra Nicholas' lektionsskabelon (content/kurser/kurser.json, lavet af scripts/kurser/importer.ts).
// Forstå AI er fælles; ChatGPT, Claude og Copilot ser man kun, hvis man har valgt værktøjet (Marco 2026-12-09).

export const criterionSchema = z.object({ id: z.string().min(1), text: z.string().min(1), must: z.boolean(), onlyOwn: z.boolean() }).strict();
export type Criterion = z.infer<typeof criterionSchema>;

const seSchema = z
  .object({
    kind: z.literal("se"),
    label: z.string(),
    type: z.string(),
    text: z.string(),
    video: z.object({ title: z.string(), length: z.string(), script: z.string() }).strict().nullable(),
  })
  .strict();

const proevSchema = z
  .object({
    kind: z.literal("proev"),
    label: z.string(),
    type: z.string(),
    tasks: z
      .object({
        own: z.string(),
        ownFallback: z.string(),
        example: z.string(),
        roles: z.object({ salg: z.string().nullable(), marketing: z.string().nullable(), oekonomi: z.string().nullable() }).strict(),
      })
      .strict(),
    material: z.string().nullable(),
    options: z.array(z.object({ letter: z.string(), text: z.string() }).strict()),
    /** Facit for "vælg den bedste" (bogstav). Tjekkes i koden, ikke af Sofia. */
    answer: z.string().nullable(),
    criteria: z.array(criterionSchema),
    hints: z.array(z.string()).length(3),
    facit: z.string().nullable(),
  })
  .strict();

export const blockSchema = z.discriminatedUnion("kind", [seSchema, proevSchema]);
export type Block = z.infer<typeof blockSchema>;
export type ProevBlock = z.infer<typeof proevSchema>;
export type SeBlock = z.infer<typeof seSchema>;

/** Quiz efter lektionen (Marco 2026-12-09: quizzen bliver). Udkast i content/kurser/kilde/quiz/*.json. */
export const quizQuestionSchema = z
  .object({ question: z.string().min(1), options: z.array(z.string().min(1)).min(2).max(4), correctIndex: z.number().int().min(0).max(3), explanation: z.string().min(1) })
  .strict()
  .refine((q) => q.correctIndex < q.options.length, { message: "correctIndex out of range" });
export type QuizQuestion = z.infer<typeof quizQuestionSchema>;

export const lessonSchema = z
  .object({
    id: z.string().regex(/^[a-z]+(-ai)?-\d+-\d+$/),
    nr: z.string().regex(/^\d+\.\d+$/),
    title: z.string().min(1),
    goal: z.string(),
    level: z.number().int().min(1).max(4),
    rhythm: z.string(),
    minutes: z.number().int().positive(),
    plan: z.string(),
    status: z.string(),
    /** Tilvalg: tæller ikke i certifikatet (fx ChatGPT 7.2). */
    optional: z.boolean(),
    /** Antal "TJEK" i lektionen: fakta, der skal tjekkes, før den udgives. */
    tjek: z.number().int().min(0),
    intro: z.object({ withContext: z.string(), fallback: z.string() }).strict(),
    /** Tom = lektionen er ikke skrevet endnu (kun struktur). */
    blocks: z.array(blockSchema),
    outro: z.string(),
    quiz: z.array(quizQuestionSchema),
    /** Kun for lektioner, der ikke er skrevet: øvelsen fra strukturen. */
    exercise: z.string().optional(),
  })
  .strict();
export type LessonJson = z.infer<typeof lessonSchema>;

export const moduleSchema = z
  .object({ nr: z.number().int().positive(), title: z.string().min(1), subtitle: z.string(), level: z.number().int().min(1).max(4), lessons: z.array(lessonSchema).min(1) })
  .strict();
export type ModuleJson = z.infer<typeof moduleSchema>;

export const kursusSchema = z
  .object({
    slug: z.enum(["forstaa-ai", "chatgpt", "claude", "copilot"]),
    tool: z.enum(["chatgpt", "claude", "copilot"]).nullable(),
    title: z.string().min(1),
    subtitle: z.string(),
    status: z.enum(["klar", "kommer-snart"]),
    modules: z.array(moduleSchema).min(1),
  })
  .strict();
export type KursusJson = z.infer<typeof kursusSchema>;
export type KursusSlug = KursusJson["slug"];

export const kurserFileSchema = z.object({ generatedFrom: z.string(), courses: z.array(kursusSchema).min(1) }).strict();
export type KurserFile = z.infer<typeof kurserFileSchema>;
