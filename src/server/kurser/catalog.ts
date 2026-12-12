import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { PrismaClient } from "@/generated/prisma/client";
import raw from "../../../content/kurser/kurser.json";
import { kurserFileSchema, type KursusJson, type KursusSlug, type LessonJson } from "@/lib/schemas/kurser";

// De nye kurser (Nicholas' lektionsskabelon, Marco 2026-12-09): Forstå AI for alle, og kun det værktøj, man har valgt.
// Indholdet ligger i content/kurser/kurser.json (pnpm kurser:import), ikke i databasen.

const FILE = kurserFileSchema.parse(raw);
export const KURSER: readonly KursusJson[] = FILE.courses;

export type Tool = "chatgpt" | "claude" | "copilot";
export const TOOLS: readonly Tool[] = ["chatgpt", "claude", "copilot"];
export const TOOL_NAME: Record<Tool, string> = { chatgpt: "ChatGPT", claude: "Claude", copilot: "Copilot" };

export const isKursusSlug = (s: string): s is KursusSlug => KURSER.some((k) => k.slug === s);
export const kursus = (slug: string) => KURSER.find((k) => k.slug === slug) ?? null;

/** Forstå AI og det valgte værktøj. Uden valg: kun Forstå AI. */
export function visibleKurser(tool: Tool | null): KursusJson[] {
  return KURSER.filter((k) => k.tool === null || k.tool === tool);
}

/** The lesson's explainer video (public/video/kurser/<kursus>-<lektion>.mp4), or null. */
export function lessonVideo(slug: string, key: string): string | null {
  const file = `${slug}-${key}.mp4`;
  return existsSync(path.join(process.cwd(), "public", "video", "kurser", file)) ? `/video/kurser/${file}` : null;
}

/** A lesson can be opened when it has content or an explainer video. */
export const lessonReady = (slug: string, l: LessonJson) => l.blocks.length > 0 || lessonVideo(slug, lessonKey(l)) !== null;

/** Lektionen ud fra adressen /forloeb/<slug>/<1-2>. */
export function findLesson(slug: string, key: string) {
  const k = kursus(slug);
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

const ROLLE: Record<string, string> = {
  SALES: "sælger",
  HR: "HR-medarbejder",
  FINANCE: "økonomimedarbejder",
  CUSTOMER_SERVICE: "kundeservicemedarbejder",
  LEADERSHIP: "leder",
  OPERATIONS: "driftsmedarbejder",
};
/** Rollevarianterne i lektionerne findes for salg, marketing og økonomi. */
export const ROLE_VARIANT: Record<string, "salg" | "marketing" | "oekonomi"> = { SALES: "salg", FINANCE: "oekonomi" };

/** Udfylder {fornavn} og {rolle}. Er der andre pladsholdere tilbage (fx {opgave_1}), bruges fallback-teksten. */
export function personal(text: string, fallback: string, who: { firstName: string; jobRole: string | null }) {
  const role = who.jobRole ? ROLLE[who.jobRole] : undefined;
  if (!text || (text.includes("{rolle}") && !role)) return fallback;
  const out = text.replace(/\{fornavn\}/g, who.firstName).replace(/\{rolle\}/g, role ?? "");
  return /\{[a-z_0-9]+\}/.test(out) ? fallback : out;
}
