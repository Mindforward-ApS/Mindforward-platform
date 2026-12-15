import { describe, expect, it } from "vitest";
import data from "../../content/stillinger/brancher.json";
import en from "../../content/stillinger/brancher.en.json";
import { ANDEN_BRANCHE, stillingName } from "@/lib/stillinger";

const allNames = [
  ...data.brancher.map((b) => b.name),
  ...data.brancher.flatMap((b) => b.stillinger.map((s) => s.name)),
  ...data.grundroller.map((g) => g.name),
  ANDEN_BRANCHE.name,
];

describe("brancher.en.json", () => {
  it("has a non-empty English name for every branche, stilling and grundrolle", () => {
    const names: Record<string, string> = en.names;
    const missing = [...new Set(allNames)].filter((n) => !names[n]?.trim());
    expect(missing).toEqual([]);
  });

  it("stillingName looks up English and falls back to Danish", () => {
    expect(stillingName("Bogholder", "en")).toBe("Bookkeeper");
    expect(stillingName("Bogholder", "da")).toBe("Bogholder");
    expect(stillingName("Ukendt stilling", "en")).toBe("Ukendt stilling");
  });
});
