import { describe, expect, it } from "vitest";
import { BRANCHER, brancheForDb07, findStilling, fit, GRUNDROLLER } from "@/lib/stillinger";

describe("brancher og stillinger", () => {
  it("20 brancher med 8 stillinger, hver med en kendt grundrolle", () => {
    expect(BRANCHER).toHaveLength(20);
    const roller = new Set(GRUNDROLLER.map((g) => g.slug));
    for (const b of BRANCHER) {
      expect(b.stillinger).toHaveLength(8);
      for (const s of b.stillinger) expect(roller.has(s.grundrolle)).toBe(true);
    }
  });

  it("finder branche ud fra DB07 (længste præfiks)", () => {
    expect(brancheForDb07("692000")?.slug).toBe("revision");
    expect(brancheForDb07("691000")?.slug).toBe("advokat");
    expect(brancheForDb07("620100")?.slug).toBe("it-software");
    expect(brancheForDb07("561010")).toBeNull();
  });

  it("indhold passer til den rigtige stilling", () => {
    const s = findStilling("engroshandel--indkoeber")!;
    const m = { branche: s.branche.slug, stilling: s.slug, grundrolle: s.grundrolle };
    expect(fit({}, m)).toBe(1); // for alle
    expect(fit({ grundroller: ["indkoeb"] }, m)).toBe(2);
    expect(fit({ grundroller: ["saelger"] }, m)).toBe(0);
    expect(fit({ brancher: ["engroshandel"], grundroller: ["indkoeb"] }, m)).toBe(4);
    expect(fit({ brancher: ["sundhed"] }, m)).toBe(0);
    expect(fit({ stillinger: ["engroshandel--indkoeber"] }, m)).toBe(4);
    expect(fit({ stillinger: ["sundhed--laege"] }, m)).toBe(0);
    expect(fit({ grundroller: ["indkoeb"] }, { branche: null, stilling: null, grundrolle: null })).toBe(0);
  });
});
