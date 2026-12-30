import { describe, expect, it } from "vitest";
import data from "../../content/stillinger/brancher.json";
import {
  canSeeKursus,
  fillPersonal,
  GRUNDROLLE_VARIANT,
  kursusAccess,
  mentionsOtherTool,
  resolveTool,
  roleVariantFor,
  roleWord,
  type ToolFacts,
} from "@/lib/kurser-retning";
import { KURSER, personal, visibleKurser } from "@/server/kurser/catalog";
import { lektionView } from "@/server/kurser/lektion";
import { examTask } from "@/server/kurser/eksamen";

// Retning (Marco 2026-12-15): the tool chosen in the onboarding is the only course the learner sees, and the stilling
// shapes the lessons. These tests pin the rules every page and action uses.

const facts = (f: Partial<ToolFacts>): ToolFacts => ({ profile: null, enrollments: [], orgDefault: null, otherProfiles: [], ...f });
const at = (key: string, d = "2026-12-15") => ({ key, updatedAt: new Date(d) });

describe("which tool the learner follows", () => {
  it("the onboarding choice wins", () => {
    expect(resolveTool(facts({ profile: "CLAUDE", enrollments: [at("CLAUDE")] }))).toEqual({ tool: "claude", source: "profile" });
  });
  it("the onboarding choice wins over an admin's default enrollment that is still active", () => {
    expect(resolveTool(facts({ profile: "CLAUDE", enrollments: [at("COPILOT"), at("CLAUDE")], orgDefault: "COPILOT" }))?.tool).toBe("claude");
  });
  it("a switch in Indstillinger moves both profile and enrollment, so the new tool is shown", () => {
    expect(resolveTool(facts({ profile: "CHATGPT", enrollments: [at("CHATGPT")] }))?.tool).toBe("chatgpt");
  });
  it("an old switch that only moved the enrollment is respected", () => {
    expect(resolveTool(facts({ profile: "CLAUDE", enrollments: [at("CHATGPT")] }))).toEqual({ tool: "chatgpt", source: "enrollment" });
  });
  it("an admin's default applies to a new member who has not chosen", () => {
    expect(resolveTool(facts({ orgDefault: "COPILOT" }))).toEqual({ tool: "copilot", source: "orgDefault" });
  });
  it("a member's own choice beats the admin's default", () => {
    expect(resolveTool(facts({ profile: "CHATGPT", orgDefault: "COPILOT" }))?.tool).toBe("chatgpt");
  });
  it("the choice from the user's other organization is used, so nobody is asked again (Marco's personal account)", () => {
    expect(resolveTool(facts({ otherProfiles: [{ key: null }, { key: "CLAUDE" }] }))).toEqual({ tool: "claude", source: "otherOrg" });
  });
  it("the organization's own default comes before another organization's answer", () => {
    expect(resolveTool(facts({ orgDefault: "COPILOT", otherProfiles: [{ key: "CLAUDE" }] }))?.tool).toBe("copilot");
  });
  it("tracks without a course (Gemini) and nothing chosen give no tool", () => {
    expect(resolveTool(facts({ profile: "GEMINI" }))).toBeNull();
    expect(resolveTool(facts({}))).toBeNull();
  });
});

describe("only the chosen tool's course is visible", () => {
  it("a Claude learner sees Forstå AI and Claude, nothing else", () => {
    expect(visibleKurser("claude").map((k) => k.slug)).toEqual(["forstaa-ai", "claude"]);
    expect(visibleKurser("claude", "en").map((k) => k.slug)).toEqual(["forstaa-ai", "claude"]);
  });
  it("after switching to ChatGPT only ChatGPT shows", () => {
    expect(visibleKurser("chatgpt").map((k) => k.slug)).toEqual(["forstaa-ai", "chatgpt"]);
  });
  it("without a choice only Forstå AI shows", () => {
    expect(visibleKurser(null).map((k) => k.slug)).toEqual(["forstaa-ai"]);
  });
  it("a direct link to another tool's course, lesson or exam is blocked", () => {
    expect(kursusAccess("chatgpt", "claude")).toEqual({ ok: false, chosen: "claude" });
    expect(kursusAccess("copilot", null)).toEqual({ ok: false, chosen: null });
    expect(kursusAccess("claude", "claude")).toEqual({ ok: true });
    expect(kursusAccess(null, "claude")).toEqual({ ok: true });
    for (const k of KURSER) expect(canSeeKursus(k.tool, "claude")).toBe(k.tool === null || k.tool === "claude");
  });
  it("search hits naming another tool are dropped", () => {
    expect(mentionsOtherTool("Claude til tekst og analyse", "chatgpt")).toBe(true);
    expect(mentionsOtherTool("ChatGPT i hverdagen", "chatgpt")).toBe(false);
    expect(mentionsOtherTool("Mødereferat fra stikord", "chatgpt")).toBe(false);
    expect(mentionsOtherTool("Copilot i Microsoft 365", null)).toBe(false);
  });
});

describe("stilling shapes the lessons", () => {
  it("maps grundroller to the lessons' role variants", () => {
    expect(roleVariantFor({ grundrolle: "saelger" })).toBe("salg");
    expect(roleVariantFor({ grundrolle: "kundeservice" })).toBe("salg");
    expect(roleVariantFor({ grundrolle: "marketing" })).toBe("marketing");
    expect(roleVariantFor({ grundrolle: "kommunikation" })).toBe("marketing");
    expect(roleVariantFor({ grundrolle: "oekonomi" })).toBe("oekonomi");
    expect(roleVariantFor({ grundrolle: "indkoeb" })).toBe("oekonomi");
    expect(roleVariantFor({ grundrolle: "it" })).toBeNull();
    expect(roleVariantFor({ grundrolle: null, jobRole: "SALES" })).toBe("salg");
    // The learner's own stilling is more precise than the admin's job role.
    expect(roleVariantFor({ grundrolle: "marketing", jobRole: "FINANCE" })).toBe("marketing");
  });
  it("every grundrolle has a {rolle} word in Danish and English, and only known ones map to a variant", () => {
    for (const g of data.grundroller) {
      expect(roleWord({ grundrolle: g.slug }, "da"), g.slug).toBeTruthy();
      expect(roleWord({ grundrolle: g.slug }, "en"), g.slug).toMatch(/^an? /);
    }
    for (const g of Object.keys(GRUNDROLLE_VARIANT)) expect(data.grundroller.some((x) => x.slug === g)).toBe(true);
  });
  it("fills name and role; keeps the greeting with the name when the full text cannot be used", () => {
    expect(fillPersonal("Hej {fornavn}. Som {rolle} gør du X.", "Du gør X.", { firstName: "Ida", role: "sælger" })).toBe("Hej Ida. Som sælger gør du X.");
    expect(fillPersonal("Hej {fornavn}. Du bruger tid på {opgave_1}.", "Nogle opgaver er oplagte.", { firstName: "Ida", role: null })).toBe("Hej Ida. Nogle opgaver er oplagte.");
    expect(fillPersonal("Du bruger tid på {opgave_1}.", "Fallback.", { firstName: "Ida", role: null, tasks: ["tilbud"] })).toBe("Du bruger tid på tilbud.");
    expect(fillPersonal("Som {rolle}.", "Fallback.", { firstName: "Ida", role: null })).toBe("Fallback.");
  });
  it("English {rolle} keeps one article", () => {
    expect(personal("As a {rolle}, you X.", "You X.", { firstName: "Ida", jobRole: null, grundrolle: "saelger" }, "en")).toBe("As a salesperson, you X.");
  });
});

// A minimal Prisma stand-in for the reads in learnerRetning: a salg learner in a company who chose Claude.
function fakeDb(o: { track: string | null; stilling: string | null }) {
  const profile = { stillingSlug: o.stilling, brancheSlug: null, track: o.track ? { key: o.track } : null };
  return {
    onboardingProfile: { findUnique: async () => profile, findMany: async () => [] },
    trackEnrollment: { findMany: async () => (o.track ? [{ updatedAt: new Date(), track: { key: o.track } }] : []) },
    organization: { findUnique: async () => ({ defaultTrack: null }) },
    membership: { findFirst: async () => ({ jobRole: null }), findMany: async () => [] },
  } as unknown as Parameters<typeof lektionView>[0];
}

describe("a lesson for a salesperson named Ida", () => {
  const owner = { userId: "u-test-ida", organizationId: "o-test" };
  it("starts the Prøv task on the salg variant and greets her by name", async () => {
    const view = (key: string) => lektionView(fakeDb({ track: "CLAUDE", stilling: "engroshandel--saelger-b2b" }), owner, { firstName: "Ida", jobRole: null }, "forstaa-ai", key);
    expect((await view("1-1"))!.intro).toMatch(/^Hej, Ida\./);
    // 1.3 asks for {opgave_1}, which the onboarding does not give, so the task starts on the role variant.
    const v = await view("1-3");
    const proev = v!.blocks.find((b) => b.kind === "proev");
    expect(proev && proev.kind === "proev" && proev.tasks.exampleIsRole).toBe(true);
    expect(proev && proev.kind === "proev" && proev.tasks.start).toBe("example");
    expect(proev && proev.kind === "proev" && proev.tasks.example).toMatch(/rabat/);
  });
  it("without a stilling: the general example and her own task first", async () => {
    const v = await lektionView(fakeDb({ track: "CLAUDE", stilling: null }), { ...owner, userId: "u-test-2" }, { firstName: "Ida", jobRole: null }, "forstaa-ai", "1-1");
    const proev = v!.blocks.find((b) => b.kind === "proev");
    expect(proev && proev.kind === "proev" && proev.tasks.exampleIsRole).toBe(false);
    expect(proev && proev.kind === "proev" && proev.tasks.start).toBe("own");
  });
});

describe("exam writing task", () => {
  it("uses the general example when the bank has no role variant", () => {
    const general = examTask("claude", 1);
    expect(general).not.toBeNull();
    expect(examTask("claude", 1, "da", "salg")?.example).toBe(general!.example);
  });
});
