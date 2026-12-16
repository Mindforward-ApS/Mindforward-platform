import { describe, expect, it, vi } from "vitest";
import { parseServerEnv } from "@/lib/env.schema";
import { klikItem, savedKlik } from "@/lib/kurser-valg";
import { modulerIRaekkefoelge } from "@/lib/kurser-raekkefoelge";
import { toolSiteByName } from "@/lib/kurser-retning";
import { lessonKey, visibleKurser } from "@/server/kurser/catalog";
import { firstLessonFor } from "@/server/onboarding/welcome";
import { SANDBOX_ONLY_BADGES, BADGE_CATALOG as BADGES } from "@/server/gamification/catalog";
import { getMessages } from "@/lib/i18n";

// Clean-up of fake, stale and half-wired things test users saw (Marco 2026-12-16, docs/00 § 10n).

const env = { NODE_ENV: "test", APP_URL: "http://localhost:3000", DATABASE_URL: "postgresql://u:p@localhost/greb", BETTER_AUTH_SECRET: "x".repeat(32) };

describe("billing flag", () => {
  it("is off unless BILLING_ENABLED=1", () => {
    expect(parseServerEnv(env).BILLING_ENABLED).toBe(false);
    expect(parseServerEnv({ ...env, BILLING_ENABLED: "" }).BILLING_ENABLED).toBe(false);
    expect(parseServerEnv({ ...env, BILLING_ENABLED: "1" }).BILLING_ENABLED).toBe(true);
  });
});

describe("Google/Microsoft only when configured", () => {
  it("lists only providers with both client id and secret", async () => {
    vi.resetModules();
    vi.doMock("@/lib/env", () => ({ serverEnv: () => ({ GOOGLE_CLIENT_ID: "g", GOOGLE_CLIENT_SECRET: "s", MICROSOFT_CLIENT_ID: "m", MICROSOFT_CLIENT_SECRET: undefined }) }));
    const { configuredSsoProviders } = await import("@/server/auth/sso");
    expect(configuredSsoProviders()).toEqual(["google"]);
    vi.doUnmock("@/lib/env");
  });
});

describe("one first lesson everywhere", () => {
  it("the welcome mail links to the first lesson of the learning plan (the tour and the dashboard use the plan too)", () => {
    for (const tool of ["chatgpt", "claude", "copilot", null] as const) {
      const plan = modulerIRaekkefoelge(visibleKurser(tool)).flatMap(({ kursus, m }) => m.lessons.filter((l) => l.blocks.length > 0 && !l.pending && !l.optional).map((l) => `/forloeb/${kursus.slug}/${lessonKey(l)}`));
      expect(firstLessonFor(tool, "da")?.path).toBe(plan[0]);
    }
  });
});

describe("click simulation result survives leaving the lesson", () => {
  it("reads back the latest saved result for the lesson", () => {
    const items = ["claude-1-1", klikItem("claude-1-2", "hint", [0, 2, 1], 95), klikItem("claude-1-2", "selv", [0, 0, 0], 61)];
    expect(savedKlik("claude-1-2", items)).toEqual({ outcome: "selv", misses: [0, 0, 0], secs: 61 });
    expect(savedKlik("claude-1-3", items)).toBeNull();
  });
});

describe("no Øvemiljø, no Miwa", () => {
  it("practice links open the learner's own tool", () => {
    expect(toolSiteByName("Claude")).toBe("https://claude.ai");
    expect(toolSiteByName("Microsoft 365 Copilot")).toBe("https://m365.cloud.microsoft");
    expect(toolSiteByName(null)).toBeNull();
  });

  it("the sandbox-only badges are real catalogue ids (so the filter in the badge queries hits them)", () => {
    for (const id of SANDBOX_ONLY_BADGES) expect(BADGES.some((b) => b.id === id)).toBe(true);
  });

  it("no user-facing text says Miwa (texts and course files; key names may keep the old name)", () => {
    const values = (v: unknown): string[] => (typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(values) : v && typeof v === "object" ? Object.values(v).flatMap(values) : []);
    for (const locale of ["da", "en"] as const) expect(values(getMessages(locale)).filter((x) => /Miwa/.test(x))).toEqual([]);
    for (const tool of ["chatgpt", "claude", "copilot"] as const) expect(values(visibleKurser(tool)).filter((x) => /Miwa/.test(x))).toEqual([]);
  });
});

describe("badge texts come from the code catalogue", () => {
  it("an old database row named after Miwa shows the Sofia text", async () => {
    const { catalogText } = await import("@/server/gamification/catalog");
    const row = catalogText({ id: "hej-miwa", name: "Hej Miwa", description: "Stil Miwa dit første spørgsmål.", icon: "HandWaving" });
    expect(row.name).toBe("Hej Sofia");
    expect(row.description).not.toContain("Miwa");
    expect(row.icon).toBe("HandWaving");
    expect(catalogText({ id: "ukendt", name: "X", description: "Y" }).name).toBe("X");
  });
});
