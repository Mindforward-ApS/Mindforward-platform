import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { PrismaClient } from "@/generated/prisma/client";
import raw from "../../../content/kurser/kurser.json";
import rawEn from "../../../content/kurser/kurser.en.json";
import klikVideoer from "./klik-videoer.json";
import type { Locale } from "@/lib/i18n";
import { kurserFileSchema, type KursusJson, type KursusSlug, type LessonJson } from "@/lib/schemas/kurser";

// De nye kurser (Nicholas' lektionsskabelon, Marco 2026-12-09): Forstå AI for alle, og kun det værktøj, man har valgt.
// Indholdet ligger i content/kurser/kurser.json (pnpm kurser:import), ikke i databasen.

const FILE = kurserFileSchema.parse(raw);
export const KURSER: readonly KursusJson[] = FILE.courses;
/** English catalog (Marco 2026-12-15): built by the importer from kilde-v2-en with Danish fallback per lesson, so it has
 *  exactly the same courses, modules and lesson ids as the Danish one. Progress is stored by lesson id, not language. */
const KURSER_EN: readonly KursusJson[] = kurserFileSchema.parse(rawEn).courses;
/** The catalog in the learner's language. */
export const kurserFor = (locale: Locale = "da"): readonly KursusJson[] => (locale === "en" ? KURSER_EN : KURSER);

export type Tool = "chatgpt" | "claude" | "copilot";
export const TOOLS: readonly Tool[] = ["chatgpt", "claude", "copilot"];
export const TOOL_NAME: Record<Tool, string> = { chatgpt: "ChatGPT", claude: "Claude", copilot: "Copilot" };

export const isKursusSlug = (s: string): s is KursusSlug => KURSER.some((k) => k.slug === s);
export const kursus = (slug: string, locale: Locale = "da") => kurserFor(locale).find((k) => k.slug === slug) ?? null;

/** Forstå AI og det valgte værktøj. Uden valg: kun Forstå AI. */
export function visibleKurser(tool: Tool | null, locale: Locale = "da"): KursusJson[] {
  return kurserFor(locale).filter((k) => k.tool === null || k.tool === tool);
}

/** Videos made for the old lessons (before 15 December 2026) whose number now belongs to a lesson on something else.
 *  They stay on disk but are not shown until a new video for the new lesson replaces them. */
const OLD_VIDEOS = new Set(["claude-1-2.mp4", "claude-1-4.mp4", "claude-4-3.mp4", "claude-5-1.mp4", "claude-5-2.mp4", "claude-6-4.mp4", "claude-7-1.mp4", "copilot-1-3.mp4"]);

/** Videos copied by `pnpm klik:sync` from the video project (out/klik/<lesson-id>.mp4): made for the lesson as it is
 *  now, so they are always shown, also on text lessons and over the OLD_VIDEOS list. */
const FRESH_VIDEOS: Readonly<Record<string, { mtime: number }>> = klikVideoer;

/** The lesson's video (public/video/kurser/<kursus>-<lektion>.mp4), or null. Only lessons whose SE is a video lesson
 *  show one; the others are text lessons. A freshly synced video is shown in any case. */
export function lessonVideo(slug: string, l: LessonJson): string | null {
  const file = `${slug}-${lessonKey(l)}.mp4`;
  const fresh = FRESH_VIDEOS[file];
  if (!fresh && !l.blocks.some((b) => b.kind === "se" && b.type === "video")) return null;
  if (!fresh && OLD_VIDEOS.has(file)) return null;
  // A fresh video carries its version, so a re-rendered video is not served from the browser cache.
  return existsSync(path.join(process.cwd(), "public", "video", "kurser", file)) ? `/video/kurser/${file}${fresh ? `?v=${fresh.mtime}` : ""}` : null;
}

/** The video in the learner's language (Marco 2026-12-15: videos stay Danish for now). In English, an
 *  <id>.en.mp4 next to the Danish file is used when it exists; otherwise the Danish video, flagged so the lesson can say
 *  "Video in Danish". */
export function lessonVideoFor(slug: string, l: LessonJson, locale: Locale = "da"): { src: string | null; inDanish: boolean } {
  const src = lessonVideo(slug, l);
  if (!src || locale === "da") return { src, inDanish: false };
  const en = `${slug}-${lessonKey(l)}.en.mp4`;
  if (existsSync(path.join(process.cwd(), "public", "video", "kurser", en))) return { src: `/video/kurser/${en}${FRESH_VIDEOS[en] ? `?v=${FRESH_VIDEOS[en].mtime}` : ""}`, inDanish: false };
  return { src, inDanish: true };
}

/** A lesson can be opened when it is written (not only planned, and not waiting for the feature to be checked). */
export const lessonReady = (_slug: string, l: LessonJson) => l.blocks.length > 0 && !l.pending;

/** Lektionen ud fra adressen /forloeb/<slug>/<1-2>. */
export function findLesson(slug: string, key: string, locale: Locale = "da") {
  const k = kursus(slug, locale);
  if (!k) return null;
  const all = k.modules.flatMap((m) => m.lessons.map((l) => ({ l, m })));
  const i = all.findIndex(({ l }) => l.nr.replace(".", "-") === key);
  if (i < 0) return null;
  const { l, m } = all[i]!;
  const next = all.slice(i + 1).find(({ l: n }) => lessonReady(k.slug, n));
  return { kursus: k, module: m, lesson: l, index: i, count: all.length, next: next ? { key: next.l.nr.replace(".", "-"), title: next.l.title, minutes: next.l.minutes } : null };
}

export const lessonKey = (l: LessonJson) => l.nr.replace(".", "-");

/** Det, kortene og oversigten skal bruge (uden lektionernes tekst, så siderne ikke sender hele kurset til browseren). */
export function summary(k: KursusJson) {
  return {
    slug: k.slug,
    tool: k.tool,
    title: k.title,
    subtitle: k.subtitle,
    status: k.status,
    modules: k.modules.map((m) => ({
      nr: m.nr,
      title: m.title,
      subtitle: m.subtitle,
      level: m.level,
      lessons: m.lessons.map((l) => ({ id: l.id, key: lessonKey(l), nr: l.nr, title: l.title, minutes: l.minutes, ready: lessonReady(k.slug, l), optional: l.optional, plan: l.plan, goal: l.goal, exercise: l.exercise ?? null })),
    })),
  };
}
export type KursusSummary = ReturnType<typeof summary>;

/** Det værktøj, brugeren har valgt (tilmelding eller Kurser). Ét aktivt spor; flere eller ingen = intet valg. */
export async function chosenTool(db: PrismaClient, owner: { userId: string; organizationId: string }): Promise<Tool | null> {
  return toolOnce(db, owner.userId, owner.organizationId);
}
const toolOnce = cache(async (db: PrismaClient, userId: string, organizationId: string): Promise<Tool | null> => {
  const profile = await db.onboardingProfile.findUnique({
    where: { organizationId_userId: { userId, organizationId } },
    select: { track: { select: { key: true } } },
  });
  const key = profile?.track?.key.toLowerCase();
  return TOOLS.find((t) => t === key) ?? null;
});

/** Skift værktøj: profilen peger på det nye spor, og kun det er aktivt. */
export async function setTool(db: PrismaClient, owner: { userId: string; organizationId: string }, tool: Tool) {
  const track = await db.track.findUnique({ where: { key: tool.toUpperCase() as "CHATGPT" | "CLAUDE" | "COPILOT" }, select: { id: true, isActive: true } });
  if (!track?.isActive) throw new Error("TRACK_UNAVAILABLE");
  await db.$transaction(async (tx) => {
    await tx.onboardingProfile.upsert({
      where: { organizationId_userId: owner },
      create: { ...owner, trackId: track.id },
      update: { trackId: track.id },
    });
    await tx.trackEnrollment.updateMany({ where: { ...owner, trackId: { not: track.id } }, data: { active: false } });
    await tx.trackEnrollment.upsert({
      where: { organizationId_userId_trackId: { ...owner, trackId: track.id } },
      create: { ...owner, trackId: track.id, active: true },
      update: { active: true },
    });
  });
}

// ── Tekster til brugeren: {fornavn}, {rolle} og rollevarianterne ─────────────────────────────────────────────

const ROLLE: Record<Locale, Record<string, string>> = {
  da: {
    SALES: "sælger",
    HR: "HR-medarbejder",
    FINANCE: "økonomimedarbejder",
    CUSTOMER_SERVICE: "kundeservicemedarbejder",
    LEADERSHIP: "leder",
    OPERATIONS: "driftsmedarbejder",
  },
  // "{rolle}" in the English texts reads "your work as {rolle}".
  en: {
    SALES: "a salesperson",
    HR: "an HR professional",
    FINANCE: "a finance professional",
    CUSTOMER_SERVICE: "a customer service agent",
    LEADERSHIP: "a manager",
    OPERATIONS: "an operations professional",
  },
};
/** Rollevarianterne i lektionerne findes for salg, marketing og økonomi. */
export const ROLE_VARIANT: Record<string, "salg" | "marketing" | "oekonomi"> = { SALES: "salg", FINANCE: "oekonomi" };

/** Udfylder {fornavn} og {rolle}. Er der andre pladsholdere tilbage (fx {opgave_1}), bruges fallback-teksten. */
export function personal(text: string, fallback: string, who: { firstName: string; jobRole: string | null }, locale: Locale = "da") {
  const role = who.jobRole ? ROLLE[locale][who.jobRole] : undefined;
  // The English roles carry their article ("a salesperson"), so "as a {rolle}" in a text becomes "as {rolle}".
  if (locale === "en") text = text.replace(/\b(a|an) \{rolle\}/gi, "{rolle}");
  if (!text || (text.includes("{rolle}") && !role)) return fallback;
  const out = text.replace(/\{fornavn\}/g, who.firstName).replace(/\{rolle\}/g, role ?? "");
  return /\{[a-z_0-9]+\}/.test(out) ? fallback : out;
}
