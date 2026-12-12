import "server-only";
import type { ProevBlock, QuizQuestion, SeBlock } from "@/lib/schemas/kurser";
import { planLine } from "./plan-line";
import { chosenTool, findLesson, lessonVideo, personal, ROLE_VARIANT, TOOL_NAME, type Tool } from "./catalog";

// Én lektion klar til visning: Sofias tekster og opgaverne er udfyldt for brugeren ({fornavn}, {rolle}), og
// eksemplet er rollevarianten, når brugeren har en af rollerne (salg, økonomi). Pladsholdere fra kontekstindsamlingen
// ({opgave_1} m.fl.) findes ikke endnu, så egen opgave bruger fallback-teksten.

export type ViewProev = Omit<ProevBlock, "tasks"> & { tasks: { own: string; example: string; exampleIsRole: boolean } };
export type ViewBlock = SeBlock | ViewProev;

export interface LektionView {
  id: string;
  course: { slug: string; title: string; href: string };
  module: { nr: number; title: string };
  lesson: { nr: string; title: string; goal: string; minutes: number; plan: string; optional: boolean; tjek: number };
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
}

export async function lektionView(
  dbClient: Parameters<typeof chosenTool>[0],
  owner: { userId: string; organizationId: string },
  who: { firstName: string; jobRole: string | null },
  slug: string,
  key: string,
): Promise<LektionView | null> {
  const found = findLesson(slug, key);
  if (!found) return null;
  const video = lessonVideo(found.kursus.slug, key);
  if (found.lesson.blocks.length === 0 && !video) return null;
  const { kursus: k, module: m, lesson: l } = found;
  const tool: Tool = k.tool ?? (await chosenTool(dbClient, owner)) ?? "chatgpt";
  const variant = who.jobRole ? ROLE_VARIANT[who.jobRole] : undefined;
  return {
    id: l.id,
    course: { slug: k.slug, title: k.tool ? TOOL_NAME[k.tool] : k.title, href: `/forloeb/${k.slug}` },
    module: { nr: m.nr, title: m.title },
    lesson: { nr: l.nr, title: l.title, goal: l.goal.replace(/^Brugeren kan /, "Når du er færdig, kan du "), minutes: l.minutes, plan: planLine(found.kursus.slug, l.plan), optional: l.optional, tjek: l.tjek },
    position: found.index + 1,
    total: found.count,
    intro: personal(l.intro.withContext, l.intro.fallback, who),
    blocks: l.blocks.map((b) => {
      if (b.kind !== "proev") return b;
      const role = variant ? b.tasks.roles[variant] : null;
      // "Samme materiale …" i en rollevariant betyder, at eksemplet ikke ændres.
      const useRole = role && !/^Samme materiale/i.test(role);
      return {
        ...b,
        tasks: {
          own: personal(b.tasks.own, b.tasks.ownFallback, who) || b.tasks.example,
          example: useRole ? role : b.tasks.example,
          exampleIsRole: Boolean(useRole),
        },
      };
    }),
    outro: l.outro,
    quiz: l.quiz,
    next: found.next ? { href: `/forloeb/${k.slug}/${found.next.key}`, title: found.next.title, minutes: found.next.minutes } : null,
    sandboxHref: `/sandkasse/${tool}`,
    video,
  };
}
