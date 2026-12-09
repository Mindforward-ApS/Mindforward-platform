import { describe, expect, it } from "vitest";
import { klaret, medBevis, omFravaer } from "@/lib/kurser-bedoemmelse";

describe("medBevis", () => {
  const svar = "Skriv et svar til en kunde, der klager. Højst 120 ord, og lov ikke kompensation.";
  it("tæller et ja med et citat fra svaret", () => {
    expect(medBevis({ id: "a", met: true, quote: "lov ikke kompensation" }, svar)).toBe(true);
  });
  it("ser bort fra store bogstaver, anførselstegn og mellemrum", () => {
    expect(medBevis({ id: "a", met: true, quote: '"HØJST  120 ord"' }, svar)).toBe(true);
  });
  it("afviser et ja uden citat", () => {
    expect(medBevis({ id: "a", met: true, quote: null }, svar)).toBe(false);
  });
  it("afviser et citat, der ikke står i svaret", () => {
    expect(medBevis({ id: "a", met: true, quote: "send en rabatkode" }, svar)).toBe(false);
  });
  it("godtager et ja uden citat, når kriteriet handler om fravær", () => {
    expect(medBevis({ id: "pii", met: true, quote: null }, svar, true)).toBe(true);
    expect(omFravaer("Prompten indeholder ikke navne på personer.")).toBe(true);
    expect(omFravaer("Angiver modtager og format.")).toBe(false);
  });
  it("afviser et nej", () => {
    expect(medBevis({ id: "a", met: false, quote: "lov ikke kompensation" }, svar)).toBe(false);
  });
});

describe("klaret", () => {
  const tre = [{ id: "a", must: false }, { id: "b", must: false }, { id: "c", must: false }];
  const fire = [...tre, { id: "d", must: false }];
  it("kræver alle ved tre kriterier", () => {
    expect(klaret(tre, (id) => id !== "c")).toBe(false);
    expect(klaret(tre, () => true)).toBe(true);
  });
  it("tillader ét manglende ved fire kriterier", () => {
    expect(klaret(fire, (id) => id !== "d")).toBe(true);
    expect(klaret(fire, (id) => id === "a" || id === "b")).toBe(false);
  });
  it("kræver altid skal-kriterier", () => {
    const medSkal = [...tre, { id: "pii", must: true }];
    expect(klaret(medSkal, (id) => id !== "pii")).toBe(false);
  });
});
