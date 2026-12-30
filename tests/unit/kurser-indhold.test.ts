import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { kurserFileSchema } from "@/lib/schemas/kurser";
import { choiceItem, choiceSlug, CHOICE_ITEM, licenceOf, savedChoices } from "@/lib/kurser-valg";
import { lessonIdFor } from "@/lib/kurser-lektion-id";
import { saveableItems } from "@/server/kurser/fremdrift";

// The new structure (kilde-v2, 15 December 2026) as imported into content/kurser/kurser.json.
const file = kurserFileSchema.parse(JSON.parse(readFileSync("content/kurser/kurser.json", "utf8")));
const lessons = file.courses.flatMap((c) => c.modules.flatMap((m) => m.lessons.map((l) => ({ c, m, l }))));
const written = lessons.filter(({ l }) => l.blocks.length > 0);

describe("imported courses", () => {
  it("has the four courses with levels 1–5 and lesson ids that match course, module and lesson", () => {
    expect(file.courses.map((c) => c.slug)).toEqual(["forstaa-ai", "chatgpt", "claude", "copilot"]);
    for (const { c, l } of lessons) expect(l.id).toBe(lessonIdFor(c.slug, l.nr));
    expect(lessons.find(({ l }) => l.id === "chatgpt-8-1")?.m.level).toBe(5);
  });

  it("level 1 is fully written: Forstå AI modules 1–4 and module 1 of every tool, each with a quiz", () => {
    const level1 = lessons.filter(({ m }) => m.level === 1);
    expect(level1.every(({ l }) => l.blocks.length > 0 && !l.pending && l.quiz.length >= 3)).toBe(true);
    expect(new Set(level1.map(({ c, m }) => `${c.slug}-${m.nr}`))).toEqual(new Set(["forstaa-ai-1", "forstaa-ai-2", "forstaa-ai-3", "forstaa-ai-4", "chatgpt-1", "claude-1", "copilot-1"]));
  });

  it("shows no writer notes: no Miwa, no TJEK, and no 'Tag med' page merged into a lesson", () => {
    const shown = JSON.stringify(written.map(({ l }) => ({ t: l.title, i: l.intro, o: l.outro, b: l.blocks, q: l.quiz, n: l.noLicence })));
    expect(shown).not.toMatch(/\bMiwa/);
    expect(shown).not.toMatch(/\bTJEK\b/);
    expect(shown).not.toContain("# Tag med");
  });

  it("reads Hjælp, KLIK SELV steps and the answer steps", () => {
    expect(new Set(written.map(({ l }) => l.help))).toEqual(new Set(["vist", "stoettet", "selv"]));
    const klik = written.flatMap(({ l }) => l.blocks.filter((b) => b.kind === "klik"));
    expect(klik.length).toBeGreaterThan(50);
    for (const b of klik) for (const s of b.steps) expect(s.instruction.length).toBeGreaterThan(3);
    const licence = lessons.find(({ l }) => l.id === "copilot-1-2")!.l.blocks.flatMap((b) => (b.kind === "klik" ? b.steps : [])).find((s) => s.choices);
    expect(licence?.choices).toEqual(["Med licens", "Uden licens", "Ved ikke endnu"]);
  });

  it("never sends a hint written as 'ingen'", () => {
    for (const { l } of written) for (const b of l.blocks) if (b.kind === "proev") for (const h of b.hints) expect(h).not.toMatch(/^ingen\.?$/i);
  });
});

describe("saved answers in KLIK SELV", () => {
  it("makes safe item ids and reads the latest answer per step", () => {
    expect(choiceSlug("Ved ikke endnu")).toBe("ved-ikke-endnu");
    expect(choiceSlug("Privat konto")).toBe("privat-konto");
    const item = choiceItem("copilot-1-2", "1-3", "Uden licens");
    expect(item).toBe("valg:copilot-1-2.1-3.uden-licens");
    expect(CHOICE_ITEM.test(item)).toBe(true);
    expect(savedChoices("copilot-1-2", ["copilot-1-1", item, "valg:claude-1-2.1-2.pro"])).toEqual({ "1-3": "uden-licens" });
  });

  it("maps the licence answer", () => {
    expect(licenceOf("med-licens")).toBe("med");
    expect(licenceOf("uden-licens")).toBe("uden");
    expect(licenceOf("ved-ikke-endnu")).toBe("ved-ikke");
    expect(licenceOf(undefined)).toBeNull();
  });

  it("is never accepted by the general progress save (only the lesson's own action writes answers)", () => {
    expect(saveableItems(["valg:copilot-1-2.1-3.med-licens", "copilot-1-1"])).toEqual(["copilot-1-1"]);
  });
});
