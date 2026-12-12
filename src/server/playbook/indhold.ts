import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { PrismaClient } from "@/generated/prisma/client";
import { findStilling, fit, type Maalgruppe } from "@/lib/stillinger";

// Playbook content per branche and stilling (Marco 2026-12-12): prompts, skills, connectors, GitHub, YouTube and AI news
// in content/playbook/*.json, tagged with grundroller/brancher/stillinger (see content/playbook/SCHEMA.md).

export type IndholdKind = "Prompt" | "Skill" | "Connector" | "GitHub" | "YouTube" | "Nyhed";
export interface IndholdItem {
  id: string; kind: IndholdKind; t: string; d: string; area?: string;
  grundroller?: string[]; brancher?: string[]; stillinger?: string[];
  min?: number; prompt?: string; steps?: string[]; tip?: string; url?: string; meta?: string; date?: string; logo?: string; tools?: string[];
}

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

/** The user's target group from the onboarding profile. */
export async function minMaalgruppe(db: PrismaClient, owner: { userId: string; organizationId: string }): Promise<Maalgruppe & { stillingNavn: string | null; brancheNavn: string | null }> {
  const p = await db.onboardingProfile.findUnique({ where: { organizationId_userId: owner }, select: { brancheSlug: true, stillingSlug: true } });
  const s = findStilling(p?.stillingSlug);
  return { branche: s?.branche.slug ?? p?.brancheSlug ?? null, stilling: s?.slug ?? null, grundrolle: s?.grundrolle ?? null, stillingNavn: s?.name ?? null, brancheNavn: s?.branche.name ?? null };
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

/** Only the fields the pages show (no tags). */
export const tilVisning = (x: IndholdItem) => ({ id: x.id, kind: x.kind, t: x.t, d: x.d, area: x.area, min: x.min, prompt: x.prompt, steps: x.steps, tip: x.tip, url: x.url, meta: x.meta, date: x.date, logo: x.logo });
