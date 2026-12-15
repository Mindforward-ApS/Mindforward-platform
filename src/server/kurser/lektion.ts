import "server-only";
import type { Help, KlikBlock, ProevBlock, QuizQuestion, SeBlock } from "@/lib/schemas/kurser";
import { licenceOf, savedChoices, stepKey, type Licence } from "@/lib/kurser-valg";
import { planLine } from "./plan-line";
import type { Locale } from "@/lib/i18n";
import { chosenTool, findLesson, lessonVideoFor, personal, ROLE_VARIANT, TOOL_NAME, type Tool } from "./catalog";

// Én lektion klar til visning: Sofias tekster og opgaverne er udfyldt for brugeren ({fornavn}, {rolle}), og
// eksemplet er rollevarianten, når brugeren har en af rollerne (salg, økonomi). Pladsholdere fra kontekstindsamlingen
// ({opgave_1} m.fl.) findes ikke endnu, så egen opgave bruger fallback-teksten.

export type ViewProev = Omit<ProevBlock, "tasks"> & { tasks: { own: string; example: string; exampleIsRole: boolean } };
export type ViewBlock = SeBlock | ViewProev | KlikBlock;

/** Where learners do KLIK SELV (Marco 2026-12-14: in their own tool, no sandbox). */
export const TOOL_SITE: Record<Tool, string> = { chatgpt: "https://chatgpt.com", claude: "https://claude.ai", copilot: "https://m365.cloud.microsoft" };

/** The Copilot licence answer lives in lesson 1.2, in the step that offers "Med licens". */
const LICENCE_LESSON = { slug: "copilot", key: "1-2" };
export function licenceStep(): { lessonId: string; key: string } | null {
  const found = findLesson(LICENCE_LESSON.slug, LICENCE_LESSON.key);
  if (!found) return null;
  for (const [bi, b] of found.lesson.blocks.entries()) {
    if (b.kind !== "klik") continue;
    const si = b.steps.findIndex((s) => s.choices?.some((c) => /^med licens/i.test(c)));
    if (si >= 0) return { lessonId: found.lesson.id, key: stepKey(bi, si) };
  }
  return null;
}

export interface LektionView {
  id: string;
  course: { slug: string; title: string; href: string };
  module: { nr: number; title: string };
  lesson: { nr: string; title: string; goal: string; minutes: number; plan: string; optional: boolean; tjek: number; help: Help };
  position: number;
  total: number;
  intro: string;
  blocks: ViewBlock[];
  outro: string;
  quiz: QuizQuestion[];
  next: { href: string; title: string; minutes: number } | null;
  sandboxHref: string;
  /** Explainer video for Lær, when one has been made (public/video/kurser/<kursus>-<lektion>.mp4). */
  video: string | null;
  /** English UI with the Danish video (no <id>.en.mp4 yet): the lesson says "Video in Danish". */
  videoInDanish: boolean;
  /** KLIK SELV is done in the learner's own tool: its name and site. */
  tool: { name: string; url: string };
  /** Answers already picked in this lesson's KLIK SELV (step key → answer slug). */
  choices: Record<string, string>;
  /** Copilot: what Sofia says without the licence, and the learner's licence answer from lesson 1.2. */
  noLicence: { text: string; licence: Licence } | null;
}

export async function lektionView(
  dbClient: Parameters<typeof chosenTool>[0],
  owner: { userId: string; organizationId: string },
  who: { firstName: string; jobRole: string | null },
  slug: string,
  key: string,
  /** The learner's progress items (finished lessons and saved answers). */
  items: readonly string[] = [],
  locale: Locale = "da",
): Promise<LektionView | null> {
  const found = findLesson(slug, key, locale);
  if (!found) return null;
  const video = lessonVideoFor(found.kursus.slug, found.lesson, locale);
  if (found.lesson.blocks.length === 0 || found.lesson.pending) return null;
  const { kursus: k, module: m, lesson: l } = found;
  const tool: Tool = k.tool ?? (await chosenTool(dbClient, owner)) ?? "chatgpt";
  const variant = who.jobRole ? ROLE_VARIANT[who.jobRole] : undefined;
  return {
    id: l.id,
    course: { slug: k.slug, title: k.tool ? TOOL_NAME[k.tool] : k.title, href: `/forloeb/${k.slug}` },
    module: { nr: m.nr, title: m.title },
    lesson: { nr: l.nr, title: l.title, goal: l.goal.replace(/^Brugeren kan /, "Når du er færdig, kan du ").replace(/^The learner can /, "When you are done, you can "), minutes: l.minutes, plan: planLine(found.kursus.slug, findLesson(slug, key)?.lesson.plan ?? l.plan, Boolean(l.noLicence), locale), optional: l.optional, tjek: l.tjek, help: l.help },
    position: found.index + 1,
    total: found.count,
    intro: personal(l.intro.withContext, l.intro.fallback, who, locale),
    blocks: l.blocks.map((b) => {
      // The video manuscript is for the video maker, never shown to the learner, so it does not leave the server.
      if (b.kind === "se") return { ...b, video: b.video ? { ...b.video, script: "" } : null, teaser: "" };
      if (b.kind !== "proev") return b;
      const role = variant ? b.tasks.roles[variant] : null;
      // "Samme materiale …" i en rollevariant betyder, at eksemplet ikke ændres.
      const useRole = role && !/^(Samme materiale|Same material)/i.test(role);
      return {
        ...b,
        tasks: {
          own: personal(b.tasks.own, b.tasks.ownFallback, who, locale) || b.tasks.example,
          example: useRole ? role : b.tasks.example,
          exampleIsRole: Boolean(useRole),
        },
      };
    }),
    outro: l.outro,
    quiz: l.quiz,
    next: found.next ? { href: `/forloeb/${k.slug}/${found.next.key}`, title: found.next.title, minutes: found.next.minutes } : null,
    sandboxHref: `/sandkasse/${tool}`,
    video: video.src,
    videoInDanish: video.inDanish,
    tool: { name: TOOL_NAME[tool], url: TOOL_SITE[tool] },
    choices: savedChoices(l.id, items),
    noLicence: l.noLicence ? { text: l.noLicence, licence: licenceFrom(items) } : null,
  };
}

function licenceFrom(items: readonly string[]): Licence {
  const step = licenceStep();
  return step ? licenceOf(savedChoices(step.lessonId, items)[step.key]) : null;
}
