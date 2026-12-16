import "server-only";
import { learnerRetning } from "@/server/kurser/retning";
import { readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { PrismaClient } from "@/generated/prisma/client";
import { findStilling, fit, stillingName, type Maalgruppe } from "@/lib/stillinger";
import { getLocale } from "@/server/i18n/locale";

// Playbook content per branche and stilling (Marco 2026-12-12): prompts, skills, connectors, GitHub, YouTube and AI news
// in content/playbook/*.json, tagged with grundroller/brancher/stillinger (see content/playbook/SCHEMA.md).

export type IndholdKind = "Prompt" | "Skill" | "Connector" | "GitHub" | "YouTube" | "Nyhed";
export interface IndholdItem {
  id: string; kind: IndholdKind; t: string; d: string; area?: string;
  grundroller?: string[]; brancher?: string[]; stillinger?: string[];
  min?: number; prompt?: string; steps?: string[]; tip?: string; url?: string; meta?: string; date?: string; logo?: string; tools?: string[];
  /** Skills: the steps (and optionally the tip) in each tool. */
  perTool?: Partial<Record<Vaerktoej, { steps: string[]; tip?: string }>>;
  /** Prompts: one line on where to use it in each tool. */
  brug?: Partial<Record<Vaerktoej, string>>;
}

/** The tool the user picked in the onboarding; the Playbook adapts to it (Marco 2026-12-12). */
export type Vaerktoej = "chatgpt" | "claude" | "copilot" | "gemini";
const VAERKTOEJ_NAVN: Record<Vaerktoej, string> = { chatgpt: "ChatGPT", claude: "Claude", copilot: "Copilot", gemini: "Gemini" };

const FILES = ["prompts", "skills", "connectors", "github", "youtube", "nyheder"] as const;

/** Every item, read once per server process. A missing or broken file is skipped (content is added over time). */
export const alleIndhold = cache((): IndholdItem[] => {
  const out: IndholdItem[] = [];
  for (const f of FILES) {
    try {
      const raw: unknown = JSON.parse(readFileSync(path.join(process.cwd(), "content", "playbook", `${f}.json`), "utf8"));
      if (Array.isArray(raw)) out.push(...(raw as IndholdItem[]).filter((x) => x && typeof x.id === "string" && typeof x.t === "string"));
    } catch {
      /* not written yet */
    }
  }
  return out;
});

/** The user's target group from the onboarding profile (job names in the request locale). */
export async function minMaalgruppe(
  db: PrismaClient,
  owner: { userId: string; organizationId: string },
): Promise<Maalgruppe & { stillingNavn: string | null; brancheNavn: string | null; vaerktoej: Vaerktoej | null; vaerktoejNavn: string | null }> {
  // The same retning as the courses (onboarding answers, also from another of the user's organizations).
  const r = await learnerRetning(db, owner);
  const p = { brancheSlug: r.brancheSlug };
  const s = findStilling(r.stillingSlug);
  const v: Vaerktoej | null = r.tool;
  const locale = await getLocale();
  return {
    branche: s?.branche.slug ?? p?.brancheSlug ?? null, stilling: s?.slug ?? null, grundrolle: s?.grundrolle ?? null, stillingNavn: s ? stillingName(s.name, locale) : null, brancheNavn: s ? stillingName(s.branche.name, locale) : null,
    vaerktoej: v, vaerktoejNavn: v ? VAERKTOEJ_NAVN[v] : null,
  };
}

/** Only what works in the user's tool (items without tools work in all). No tool chosen yet: everything. */
export function iVaerktoej(items: IndholdItem[], v: Vaerktoej | null): IndholdItem[] {
  return v ? items.filter((x) => !x.tools?.length || x.tools.includes(v)) : items;
}

/** Items that fit the user, best first (own stilling, then industry, then job type, then everyone). News newest first. */
export function tilMig(items: IndholdItem[], m: Maalgruppe): IndholdItem[] {
  return items
    .map((x) => ({ x, f: fit(x, m) }))
    .filter((r) => r.f > 0)
    .sort((a, b) => (a.x.kind === "Nyhed" && b.x.kind === "Nyhed" ? (b.x.date ?? "").localeCompare(a.x.date ?? "") : b.f - a.f))
    .map((r) => r.x);
}

/** The old example items (until the new files are written), shown to everyone. */
import { PLAYS } from "@/components/platform/playbook/data";
export function medEksempler(items: IndholdItem[]): IndholdItem[] {
  const kinds = new Set(items.map((x) => x.kind));
  const old = PLAYS.filter((p) => p.kind !== "Kilde" && !kinds.has(p.kind as IndholdKind)).map(
    (p): IndholdItem => ({ id: p.id, kind: p.kind as IndholdKind, t: p.t, d: p.d, area: p.area, min: p.min, prompt: p.prompt, steps: p.steps, tip: p.tip, url: p.url, meta: p.meta, logo: p.logo }),
  );
  return [...items, ...old];
}

/** Only the fields the pages show (no tags), with the steps, tip and usage line for the user's tool. */
export const tilVisning = (v: Vaerktoej | null) => (x: IndholdItem) => {
  const pt = v ? x.perTool?.[v] : undefined;
  return { id: x.id, kind: x.kind, t: x.t, d: x.d, area: x.area, min: x.min, prompt: x.prompt, steps: pt?.steps ?? x.steps, tip: pt?.tip ?? x.tip, brug: v ? x.brug?.[v] : undefined, url: x.url, meta: x.meta, date: x.date, logo: x.logo };
};
