import { z } from "zod";

// Kurserne fra lektionsskabelonen (content/kurser/kurser.json, lavet af scripts/kurser/importer.ts fra kilde-v2).
// Forstå AI er fælles; ChatGPT, Claude og Copilot ser man kun, hvis man har valgt værktøjet (Marco 2026-12-09).
// Ny opbygning 15. december 2026: niveau 1–5, Måltype, Hjælp (Vist, Støttet, Selv), Kæde og KLIK SELV.

/** How much help a lesson or exercise gives (formatregler, Marco 2026-12-14): vist = hints from the start,
 *  stoettet = hints only after two failed attempts, selv = no hints. */
export const helpSchema = z.enum(["vist", "stoettet", "selv"]);
export type Help = z.infer<typeof helpSchema>;

export const criterionSchema = z.object({ id: z.string().min(1), text: z.string().min(1), must: z.boolean(), onlyOwn: z.boolean() }).strict();
export type Criterion = z.infer<typeof criterionSchema>;

const seSchema = z
  .object({
    kind: z.literal("se"),
    label: z.string(),
    type: z.string(),
    text: z.string(),
    video: z.object({ title: z.string(), length: z.string(), script: z.string() }).strict().nullable(),
    /** "Teaser til næste lektion": a note for the video maker (what the last 5–10 seconds show). Not shown as text. */
    teaser: z.string(),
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
    /** Only "sortér": the items and the group (index) each one belongs to. Checked in the code, like `answer`. */
    sort: z
      .object({ groups: z.array(z.string().min(1)).min(2), items: z.array(z.object({ text: z.string().min(1), group: z.number().int().min(0) }).strict()).min(2) })
      .strict()
      .refine((s) => s.items.every((i) => i.group < s.groups.length), { message: "group out of range" })
      .optional(),
    criteria: z.array(criterionSchema),
    hints: z.array(z.string()).length(3),
    facit: z.string().nullable(),
    /** The help in this exercise ("Hints vises" / "Hjælp i øvelsen", else the lesson's Hjælp). */
    help: helpSchema,
  })
  .strict();

/** One step of KLIK SELV: "instruktion | mål | kvittering | fejlklik | hint". `choices` when the step is an answer the
 *  learner picks (fx "Hvilket abonnement har du?"): every choice is right and the answer is saved. */
export const klikStepSchema = z
  .object({ instruction: z.string().min(1), goal: z.string(), receipt: z.string(), wrong: z.string(), hint: z.string(), choices: z.array(z.string().min(1)).nullable() })
  .strict();
export type KlikStep = z.infer<typeof klikStepSchema>;

/** KLIK SELV. Marco 2026-12-14: learners do it in their own tool, so it is shown as a checklist. */
const klikSchema = z
  .object({
    kind: z.literal("klik"),
    label: z.string(),
    intro: z.string(),
    outro: z.string(),
    help: helpSchema,
    steps: z.array(klikStepSchema).min(1),
  })
  .strict();

export const blockSchema = z.discriminatedUnion("kind", [seSchema, proevSchema, klikSchema]);
export type Block = z.infer<typeof blockSchema>;
export type ProevBlock = z.infer<typeof proevSchema>;
export type SeBlock = z.infer<typeof seSchema>;
export type KlikBlock = z.infer<typeof klikSchema>;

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
    level: z.number().int().min(1).max(5),
    /** Måltype: Betjening, Formulering, Dømmekraft, Viden, Tilsyn (or "Betjening + skrivning"). */
    goalType: z.string(),
    help: helpSchema,
    /** Kæde: lessons on the same function, help stepped down along the chain. Null = ingen. */
    chain: z.string().nullable(),
    /** "Stillbillede" under Sofia's intro in a Støttet/Selv lesson: a note on which still from the earlier video to show. */
    still: z.string(),
    /** Status says "Venter": the lesson is only a skeleton until the feature has been seen in a real account. */
    pending: z.boolean(),
    /** "Alternativ uden licens" (Copilot): what Sofia says to learners without the licence. */
    noLicence: z.string().nullable(),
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
  .object({ nr: z.number().int().positive(), title: z.string().min(1), subtitle: z.string(), level: z.number().int().min(1).max(5), lessons: z.array(lessonSchema).min(1) })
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
