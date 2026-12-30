import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { lessonIdFor } from "@/lib/kurser-lektion-id";
import { parseSort, sortAllPlaced, sortRightCount } from "@/lib/kurser-sorter";
import { kurserFileSchema } from "@/lib/schemas/kurser";

const MATERIAL = "Tre eksempler:\n1. Fast grænse.\n2. Lært mønster.\n3. Endnu en regel.";

describe("parseSort", () => {
  it("reads the items from the material and the groups from the answer key", () => {
    expect(parseSort(MATERIAL, "Regler: 1, 3. Machine learning: 2.")).toEqual({
      ok: true,
      sort: { groups: ["Regler", "Machine learning"], items: [{ text: "Fast grænse.", group: 0 }, { text: "Lært mønster.", group: 1 }, { text: "Endnu en regel.", group: 0 }] },
    });
  });

  it("refuses an item without a group, in two groups, or an unknown number", () => {
    expect(parseSort(MATERIAL, "Regler: 1. Machine learning: 2.").ok).toBe(false);
    expect(parseSort(MATERIAL, "Regler: 1, 2, 3. Machine learning: 2.").ok).toBe(false);
    expect(parseSort(MATERIAL, "Regler: 1, 3. Machine learning: 2, 4.").ok).toBe(false);
  });

  it("refuses missing items or fewer than two groups", () => {
    expect(parseSort(undefined, "Regler: 1. Machine learning: 2.").ok).toBe(false);
    expect(parseSort(MATERIAL, "Regler: 1, 2, 3.").ok).toBe(false);
    expect(parseSort(MATERIAL, undefined).ok).toBe(false);
  });
});

describe("checking a sort exercise", () => {
  const sort = { groups: ["A", "B"], items: [{ text: "x", group: 0 }, { text: "y", group: 1 }] };
  it("counts right items and knows when all are placed", () => {
    expect(sortAllPlaced(sort, { 0: 0 })).toBe(false);
    expect(sortAllPlaced(sort, { 0: 0, 1: 0 })).toBe(true);
    expect(sortRightCount(sort, {})).toBe(0);
    expect(sortRightCount(sort, { 0: 0, 1: 0 })).toBe(1);
    expect(sortRightCount(sort, { 0: 0, 1: 1 })).toBe(2);
  });
});

describe("Forstå AI module 1 (Hvad er AI?)", () => {
  const load = (f: string) => kurserFileSchema.parse(JSON.parse(readFileSync(`content/kurser/${f}`, "utf8"))).courses[0]!.modules[0]!;

  it("starts with the two new lessons, and the moved lessons keep the id their progress is saved under", () => {
    const m = load("kurser.json");
    expect(m.title).toBe("Hvad er AI?");
    expect(m.lessons.map((l) => [l.nr, l.id, l.title])).toEqual([
      ["1.1", "forstaa-ai-1-4", "Forstå, hvad AI er"],
      ["1.2", "forstaa-ai-1-5", "Kend de slags AI, du møder"],
      ["1.3", "forstaa-ai-1-1", "Forstå, hvad en sprogmodel gør"],
      ["1.4", "forstaa-ai-1-2", "Vælg opgaver, AI er god til"],
      ["1.5", "forstaa-ai-1-3", "Vælg det værktøj, der passer dig"],
    ]);
  });

  it("has the six examples of 1.1 in two groups", () => {
    const b = load("kurser.json").lessons[0]!.blocks.find((x) => x.kind === "proev")!;
    expect(b.kind === "proev" && b.sort?.groups).toEqual(["Regler", "Machine learning"]);
    expect(b.kind === "proev" && b.sort?.items.map((i) => i.group)).toEqual([0, 1, 0, 1, 0, 1]);
  });

  it("the English catalog has the same lessons in the same places", () => {
    const [da, en] = [load("kurser.json"), load("kurser.en.json")];
    expect(en.lessons.map((l) => [l.nr, l.id])).toEqual(da.lessons.map((l) => [l.nr, l.id]));
    expect(en.lessons[2]!.title).toBe("Understand what a language model does");
  });

  it("lessonIdFor leaves every other lesson alone", () => {
    expect(lessonIdFor("chatgpt", "1.1")).toBe("chatgpt-1-1");
    expect(lessonIdFor("forstaa-ai", "2.1")).toBe("forstaa-ai-2-1");
  });
});
