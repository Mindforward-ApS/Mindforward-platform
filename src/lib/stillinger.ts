import data from "../../content/stillinger/brancher.json";
import en from "../../content/stillinger/brancher.en.json";
import type { Locale } from "@/lib/i18n/locale";

// Brancher, stillinger and grundroller (Marco 2026-12-12): the 20 most common office industries in Denmark with 8 jobs
// each. Every stilling has a grundrolle, so content can be shared across industries. Pure data, client and server.

export interface Stilling { slug: string; name: string; grundrolle: string }
export interface Branche { slug: string; name: string; kontor: string; db07: string[]; stillinger: Stilling[] }

export const BRANCHER: readonly Branche[] = data.brancher;
export const GRUNDROLLER: readonly { slug: string; name: string }[] = data.grundroller;

export const findBranche = (slug: string | null | undefined) => BRANCHER.find((b) => b.slug === slug) ?? null;
/** "Anden branche": the user picks a kind of job instead (slug "andet--<grundrolle>"). */
export const ANDEN_BRANCHE: Branche = { slug: "andet", name: "Anden branche", kontor: "", db07: [], stillinger: [] };

export function findStilling(slug: string | null | undefined): (Stilling & { branche: Branche }) | null {
  if (slug?.startsWith("andet--")) {
    const g = GRUNDROLLER.find((x) => `andet--${x.slug}` === slug);
    return g ? { slug, name: g.name, grundrolle: g.slug, branche: ANDEN_BRANCHE } : null;
  }
  for (const b of BRANCHER) {
    const s = b.stillinger.find((x) => x.slug === slug);
    if (s) return { ...s, branche: b };
  }
  return null;
}

const EN_NAMES: Readonly<Record<string, string>> = en.names;

/** A branche, stilling or grundrolle name in the UI language (English lookup, Danish fallback). */
export function stillingName(name: string, locale: Locale): string {
  return locale === "en" ? (EN_NAMES[name] ?? name) : name;
}

/** The industry for a DB07 code (CVR), longest prefix wins. */
export function brancheForDb07(code: string | null | undefined): Branche | null {
  if (!code) return null;
  let best: { b: Branche; len: number } | null = null;
  for (const b of BRANCHER) for (const p of b.db07) if (code.startsWith(p) && (!best || p.length > best.len)) best = { b, len: p.length };
  return best?.b ?? null;
}

/** Who the content is for: the user's branche, stilling and grundrolle (all optional). */
export interface Maalgruppe { branche: string | null; stilling: string | null; grundrolle: string | null }

/** Does an item (tagged with grundroller/brancher/stillinger; empty = everyone) fit the user? 0 = no, higher = better. */
export function fit(item: { grundroller?: string[]; brancher?: string[]; stillinger?: string[] }, m: Maalgruppe): number {
  const g = item.grundroller ?? [], b = item.brancher ?? [], s = item.stillinger ?? [];
  if (m.stilling && s.includes(m.stilling)) return 4;
  if (s.length) return 0; // made for other jobs
  if (b.length && (!m.branche || !b.includes(m.branche))) return 0;
  if (g.length && (!m.grundrolle || !g.includes(m.grundrolle))) return 0;
  return 1 + (b.length ? 2 : 0) + (g.length ? 1 : 0);
}
