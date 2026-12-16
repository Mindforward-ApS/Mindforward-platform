"use server";

import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { chosenTool, lessonKey, lessonReady, visibleKurser, type Tool } from "@/server/kurser/catalog";
import { getLocale, getT } from "@/server/i18n/locale";

// Search in the top bar (Marco 2026-12-15): the learner's own courses only — Forstå AI and the chosen tool's course,
// with their modules and lessons. Nothing from another tool's course is ever returned.

export type SoegHit = { t: string; sub: string; href: string };

export async function searchKurser(): Promise<{ tool: Tool | null; hits: SoegHit[] }> {
  let ctx;
  try {
    ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  } catch (err) {
    if (err instanceof AuthzError) return { tool: null, hits: [] };
    throw err;
  }
  const tool = await chosenTool(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  const sub = (await getT()).app.search;
  const hits = visibleKurser(tool, await getLocale()).flatMap((k) => [
    { t: k.title, sub: sub.course, href: `/forloeb/${k.slug}` },
    ...k.modules.flatMap((m) =>
      m.lessons.filter((l) => lessonReady(k.slug, l)).map((l) => ({ t: l.title, sub: `${k.title} · ${l.nr}`, href: `/forloeb/${k.slug}/${lessonKey(l)}` })),
    ),
  ]);
  return { tool, hits };
}
