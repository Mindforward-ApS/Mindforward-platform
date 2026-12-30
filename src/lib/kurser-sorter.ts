// The exercise type "sortér": the learner puts each item in one of the groups, and the code checks it against the
// answer key (no AI). Pure rules shared by the importer and the lesson page.

export interface Sort { groups: string[]; items: { text: string; group: number }[] }

/** Items from the numbered list in the material, groups from the answer key ("Regler: 1, 3. Machine learning: 2."). */
export function parseSort(material: string | undefined, facit: string | undefined): { ok: true; sort: Sort } | { ok: false; error: string } {
  const texts = new Map<number, string>();
  for (const line of (material ?? "").split("\n")) {
    const m = /^\s*(\d+)\.\s+(.+)$/.exec(line);
    if (m) texts.set(Number(m[1]), m[2]!.trim());
  }
  if (texts.size < 2) return { ok: false, error: "no numbered items in Materiale til øvelsen" };
  const groups: string[] = [];
  const groupOf = new Map<number, number>();
  for (const m of (facit ?? "").matchAll(/([^:.\n]+):\s*(\d+(?:\s*,\s*\d+)*)/g)) {
    groups.push(m[1]!.trim());
    for (const n of m[2]!.split(",").map(Number)) {
      if (!texts.has(n)) return { ok: false, error: `Facit names item ${n}, which is not in the material` };
      if (groupOf.has(n)) return { ok: false, error: `item ${n} is in two groups` };
      groupOf.set(n, groups.length - 1);
    }
  }
  if (groups.length < 2) return { ok: false, error: `Facit has fewer than two groups (expected "Gruppe: 1, 3. Gruppe: 2.")` };
  const items: Sort["items"] = [];
  for (const [n, text] of texts) {
    const group = groupOf.get(n);
    if (group === undefined) return { ok: false, error: `item ${n} has no group in Facit` };
    items.push({ text, group });
  }
  return { ok: true, sort: { groups, items } };
}

/** The learner's answer: item index → group index. */
export type SortPicks = Readonly<Record<number, number>>;
export const sortAllPlaced = (s: Sort, picks: SortPicks) => s.items.every((_, i) => picks[i] !== undefined);
export const sortRightCount = (s: Sort, picks: SortPicks) => s.items.filter((it, i) => picks[i] === it.group).length;
