import { describe, expect, it } from "vitest";
import { da } from "@/lib/i18n/da";
import { en } from "@/lib/i18n/en";
import { getMessages, isLocale } from "@/lib/i18n";

// The English switch (Marco 2026-12-15): en must mirror da key for key. The typecheck already catches most of this;
// the test also checks placeholders, tuple lengths, empty strings and leftover Danish at runtime.

type Leaf = { path: string; value: unknown };
function leaves(node: unknown, path = ""): Leaf[] {
  if (Array.isArray(node)) return [{ path: `${path}#length`, value: node.length }, ...node.flatMap((v, i) => leaves(v, `${path}[${i}]`))];
  if (node && typeof node === "object") return Object.entries(node).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  return [{ path, value: node }];
}
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

const daLeaves = new Map(leaves(da).map((l) => [l.path, l.value]));
const enLeaves = new Map(leaves(en).map((l) => [l.path, l.value]));

describe("i18n dictionaries", () => {
  it("en has exactly the same keys and list lengths as da", () => {
    const missing = [...daLeaves.keys()].filter((k) => !enLeaves.has(k));
    const extra = [...enLeaves.keys()].filter((k) => !daLeaves.has(k));
    expect(missing).toEqual([]);
    expect(extra).toEqual([]);
    for (const [k, v] of daLeaves) if (k.endsWith("#length")) expect(enLeaves.get(k), k).toBe(v);
  });

  it("every English string keeps the Danish placeholders and is filled in when the Danish one is", () => {
    // The team message templates show the merge field itself to the admin ({fornavn} / {firstname}); not filled by format().
    const shownMergeField = new Set(["pages.team.msgNew", "pages.team.msgStarted", "pages.team.placeholderHint"]);
    const bad: string[] = [];
    for (const [k, v] of daLeaves) {
      const e = enLeaves.get(k);
      if (typeof v !== "string" || typeof e !== "string") continue;
      if (!shownMergeField.has(k) && placeholders(v).join() !== placeholders(e).join()) bad.push(`${k}: {${placeholders(v).join(",")}} vs {${placeholders(e).join(",")}}`);
      if (v.trim() && !e.trim()) bad.push(`${k}: empty in en`);
    }
    expect(bad).toEqual([]);
  });

  it("English strings contain no Danish letters, apart from proper names", () => {
    // Fictional companies and Danish authorities keep their names.
    const names = /Bølgegrøn|Fjordlys Møbler|Kragsø|Datatilsynet|Søren|Jørgen|Løgstør|Århus|Køge|æøå/g;
    const hits = [...enLeaves].filter(([, v]) => typeof v === "string" && /[æøåÆØÅ]/.test(v.replace(names, ""))).map(([k, v]) => `${k}: ${String(v)}`);
    expect(hits).toEqual([]);
  });

  it("getMessages picks the dictionary by locale and falls back to Danish", () => {
    expect(getMessages("en")).toBe(en);
    expect(getMessages("da")).toBe(da);
    expect(getMessages()).toBe(da);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("de")).toBe(false);
  });
});
