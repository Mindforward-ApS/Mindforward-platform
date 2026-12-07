import { describe, expect, it } from "vitest";
import { badgeRules, hadBreakBefore, workdayStreak, type EventType, type FactSource, type GamEvent } from "@/server/gamification/badge-rules";
import { BADGE_CATALOG } from "@/server/gamification/catalog";
import { levelFor, levelProgress, LEVELS, XP } from "@/server/gamification/config";
import { mergeResults, recordEvent, xpFor, type Actor, type GamificationStore } from "@/server/gamification/engine";

// In-memory store with the same unique keys as the DB: (userId, dedupeKey), (userId, sourceKey), (userId, badgeId).
function memoryStore(opts: { today?: string; days?: string[]; minutes?: number; certificates?: number; onboarding?: boolean } = {}) {
  const events: { userId: string; type: EventType; payload: Record<string, unknown>; key: string | null }[] = [];
  const xp = new Map<string, number>();
  const badges = new Set<string>();
  const progress = new Map<string, { current: number; target: number }>();
  const extra = { minutes: opts.minutes ?? 0 };
  const store: GamificationStore & { events: typeof events; progress: typeof progress; extra: typeof extra } = {
    events,
    progress,
    extra,
    async insertEvent(a, e, key) {
      if (key && events.some((x) => x.userId === a.userId && x.key === key)) return false;
      events.push({ userId: a.userId, type: e.type, payload: e.payload, key });
      return true;
    },
    async grantXp(a, grants) {
      let paid = 0;
      for (const g of grants) {
        const k = `${a.userId}|${g.sourceKey}`;
        if (xp.has(k)) continue;
        xp.set(k, g.amount);
        paid += g.amount;
      }
      return paid;
    },
    activeBadges: async () => BADGE_CATALOG.filter((b) => b.active).map((b) => ({ id: b.id, name: b.name, description: b.description, icon: b.icon, tier: b.tier, active: true })),
    unlockedIds: async (u) => new Set([...badges].filter((k) => k.startsWith(`${u}|`)).map((k) => k.split("|")[1]!)),
    async unlock(a, id) {
      const k = `${a.userId}|${id}`;
      if (badges.has(k)) return false;
      badges.add(k);
      return true;
    },
    async setProgress(u, id, current, target) {
      progress.set(`${u}|${id}`, { current, target });
    },
    badgeShare: async () => 4,
    facts: (a): FactSource => {
      const mine = () => events.filter((e) => e.userId === a.userId);
      const slugs = (type: EventType, key: string) => mine().filter((e) => e.type === type).map((e) => e.payload[key]).filter((v): v is string => typeof v === "string");
      return {
        countEvents: async (type, m) => mine().filter((e) => e.type === type && (!m || e.payload[m.key] === m.value)).length,
        activityDays: async () => [...(opts.days ?? []), ...(mine().length ? [opts.today ?? "2026-12-07"] : [])],
        minutesSaved: async () => extra.minutes,
        totalXp: async () => [...xp].filter(([k]) => k.startsWith(`${a.userId}|`)).reduce((s, [, v]) => s + v, 0),
        onboardingDone: async () => !!opts.onboarding || mine().some((e) => e.type === "ONBOARDING_DONE"),
        certificates: async () => opts.certificates ?? 0,
        completedModules: async () => slugs("MODULE_COMPLETED", "moduleSlug"),
        completedCourses: async () => slugs("COURSE_COMPLETED", "courseSlug"),
        today: () => opts.today ?? "2026-12-07",
      };
    },
  };
  return store;
}

const me: Actor = { userId: "u1", organizationId: "o1" };
const ids = (r: { unlockedBadges: { id: string }[] }) => r.unlockedBadges.map((b) => b.id);

describe("levels and XP config", () => {
  it("has the five levels from the spec", () => {
    expect(LEVELS.map((l) => [l.title, l.minXp])).toEqual([["Nysgerrig", 0], ["Prøver", 100], ["Bruger", 300], ["Automatør", 700], ["Superbruger", 1500]]);
    expect(levelFor(99).title).toBe("Nysgerrig");
    expect(levelFor(100).title).toBe("Prøver");
    expect(levelFor(5000).title).toBe("Superbruger");
    expect(levelProgress(200)).toMatchObject({ pct: 50, next: { title: "Bruger" } });
    expect(levelProgress(1500).pct).toBe(100);
  });

  it("pays XP per source", () => {
    expect(xpFor({ type: "LESSON_COMPLETED", payload: { lessonId: "l" } })).toEqual([{ source: "LESSON_COMPLETED", sourceKey: "lesson:l", amount: XP.LESSON_COMPLETED }]);
    expect(xpFor({ type: "QUIZ_PASSED", payload: { lessonId: "l", firstTryAll: false } })).toEqual([]);
    expect(xpFor({ type: "QUIZ_PASSED", payload: { lessonId: "l", firstTryAll: true } })[0]?.amount).toBe(5);
    expect(xpFor({ type: "MISSION_COMPLETED", payload: { moduleId: "m", xp: 50 } })[0]?.amount).toBe(50);
    expect(xpFor({ type: "MISSION_COMPLETED", payload: { moduleId: "m", xp: 9999 } })[0]?.amount).toBe(XP.MISSION_DEFAULT);
    expect(xpFor({ type: "REVIEW_ANSWERED", payload: { reviewId: "r" } })[0]?.amount).toBe(5);
  });
});

describe("idempotency", () => {
  it("the same event twice gives no double XP and no double badge", async () => {
    const s = memoryStore();
    const a = await recordEvent(s, me, "LESSON_COMPLETED", { lessonId: "l1" }, "lesson:l1");
    const b = await recordEvent(s, me, "LESSON_COMPLETED", { lessonId: "l1" }, "lesson:l1");
    expect(a.xpGained).toBe(20);
    expect(ids(a)).toContain("prompt-starter");
    expect(b).toMatchObject({ duplicate: true, xpGained: 0, totalXp: 20, unlockedBadges: [] });
    expect(s.events).toHaveLength(1);
  });

  it("XP is keyed on the source even without a dedupe key", async () => {
    const s = memoryStore();
    await recordEvent(s, me, "LESSON_COMPLETED", { lessonId: "l1" });
    const again = await recordEvent(s, me, "LESSON_COMPLETED", { lessonId: "l1" });
    expect(again.xpGained).toBe(0);
    expect(again.unlockedBadges).toEqual([]);
  });

  it("reports a level up", async () => {
    const s = memoryStore();
    let last;
    for (let i = 0; i < 5; i++) last = await recordEvent(s, me, "LESSON_COMPLETED", { lessonId: `l${i}` }, `lesson:l${i}`);
    expect(last).toMatchObject({ totalXp: 100, newLevel: { nr: 2, title: "Prøver" } });
  });

  it("merges several results into one answer", () => {
    const r = (xp: number, badges: string[], lvl?: number) => ({ duplicate: false, xpGained: xp, totalXp: 0, level: { nr: 1, title: "" }, ...(lvl ? { newLevel: { nr: lvl, title: "x" } } : {}), unlockedBadges: badges.map((id) => ({ id, name: id, description: "", icon: "", tier: "COMMON" as const })) });
    expect(mergeResults([r(20, ["a"]), r(5, ["b"], 2)])).toMatchObject({ xpGained: 25, newLevel: { nr: 2 }, unlockedBadges: [{ id: "a" }, { id: "b" }] });
    expect(mergeResults([])).toBeNull();
  });
});

describe("badge rules", () => {
  it("every active catalogue badge has a rule, and every rule has a badge", () => {
    const active = BADGE_CATALOG.filter((b) => b.active).map((b) => b.id).sort();
    expect(Object.keys(badgeRules).sort()).toEqual(active);
    expect(BADGE_CATALOG.filter((b) => !b.active)).toHaveLength(10);
    expect(BADGE_CATALOG.find((b) => b.id === "miwas-hemmelighed")?.hidden).toBe(true);
  });

  it("hej-miwa: onboarding done + first tutor question", async () => {
    const s = memoryStore({ onboarding: true });
    expect(ids(await recordEvent(s, me, "TUTOR_QUESTION", {}))).toContain("hej-miwa");
    const t = memoryStore();
    expect(ids(await recordEvent(t, me, "TUTOR_QUESTION", {}))).not.toContain("hej-miwa");
    expect(ids(await recordEvent(t, me, "ONBOARDING_DONE", {}))).toContain("hej-miwa");
  });

  it("spoergelysten: 10 tutor questions", async () => {
    const s = memoryStore();
    for (let i = 0; i < 9; i++) expect(ids(await recordEvent(s, me, "TUTOR_QUESTION", {}))).not.toContain("spoergelysten");
    expect(ids(await recordEvent(s, me, "TUTOR_QUESTION", {}))).toContain("spoergelysten");
  });

  it("ren-plade: only when every question was right on the first try", async () => {
    const s = memoryStore();
    expect(ids(await recordEvent(s, me, "QUIZ_PASSED", { lessonId: "l1", firstTryAll: false }))).not.toContain("ren-plade");
    expect(ids(await recordEvent(s, me, "QUIZ_PASSED", { lessonId: "l2", firstTryAll: true }))).toContain("ren-plade");
  });

  it("ubrudt-kaede: 7 working days, weekends do not break it", () => {
    // Mon 2026-11-30 … Mon 2026-12-07, weekend 5–6 Dec empty.
    const days = ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-07"];
    expect(workdayStreak(days, "2026-12-07")).toBe(6);
    expect(workdayStreak(["2026-11-27", ...days], "2026-12-07")).toBe(7);
    // Today without activity yet keeps yesterday's chain; a missed working day breaks it.
    expect(workdayStreak(days.slice(0, 5), "2026-12-07")).toBe(5);
    expect(workdayStreak(["2026-12-01", "2026-12-03"], "2026-12-03")).toBe(1);
    expect(workdayStreak([], "2026-12-06")).toBe(0);
  });

  it("ubrudt-kaede unlocks through the engine", async () => {
    const s = memoryStore({ today: "2026-12-07", days: ["2026-11-27", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"] });
    expect(ids(await recordEvent(s, me, "LOGIN", {}))).toContain("ubrudt-kaede");
    expect(s.progress.get("u1|ubrudt-kaede")).toEqual({ current: 7, target: 7 });
  });

  it("comeback: module finished after a break of 14+ days", async () => {
    expect(hadBreakBefore(["2026-11-01", "2026-12-05"], "2026-12-07", 14)).toBe(true);
    expect(hadBreakBefore(["2026-11-30", "2026-12-05"], "2026-12-07", 14)).toBe(false);
    // An old break long ago, then weekly activity: not a comeback now.
    expect(hadBreakBefore(["2026-09-01", "2026-10-01", "2026-10-08", "2026-10-15", "2026-10-22", "2026-10-29", "2026-11-05", "2026-11-12", "2026-11-19", "2026-11-26", "2026-12-03"], "2026-12-07", 14)).toBe(false);
    const s = memoryStore({ today: "2026-12-07", days: ["2026-11-01"] });
    expect(ids(await recordEvent(s, me, "MODULE_COMPLETED", { moduleSlug: "claude-m02" }))).toContain("comeback");
  });

  it("foerste-forbindelse, automatoer, foerste-prompt, prompt-starter", async () => {
    const s = memoryStore();
    expect(ids(await recordEvent(s, me, "CONNECTOR_ADDED", {}))).toContain("foerste-forbindelse");
    const auto = await recordEvent(s, me, "AUTOMATION_BUILT", {});
    expect(auto.unlockedBadges).toEqual([expect.objectContaining({ id: "automatoer", tier: "RARE", sharePct: 4 })]);
    expect(ids(await recordEvent(s, me, "PRACTICE_SENT", {}))).toContain("foerste-prompt");
  });

  it("sparet-en-time: total saved ≥ 60 min, with progress", async () => {
    const s = memoryStore({ minutes: 30 });
    expect(ids(await recordEvent(s, me, "MISSION_COMPLETED", { moduleId: "m1" }))).not.toContain("sparet-en-time");
    expect(s.progress.get("u1|sparet-en-time")).toEqual({ current: 30, target: 60 });
    s.extra.minutes = 60;
    expect(ids(await recordEvent(s, me, "MISSION_COMPLETED", { moduleId: "m2" }))).toContain("sparet-en-time");
  });

  it("ai-act-klar and topic badges: the right module", async () => {
    const s = memoryStore();
    expect(ids(await recordEvent(s, me, "MODULE_COMPLETED", { moduleSlug: "claude-m01" }))).toEqual(expect.not.arrayContaining(["ai-act-klar"]));
    expect(ids(await recordEvent(s, me, "MODULE_COMPLETED", { moduleSlug: "claude-m15" }))).toContain("ai-act-klar");
    expect(ids(await recordEvent(s, me, "MODULE_COMPLETED", { moduleSlug: "claude-m06" }))).toContain("researcher");
  });

  it("superbruger-claude + forloebsmester: Claude course completed", async () => {
    const s = memoryStore();
    expect(ids(await recordEvent(s, me, "COURSE_COMPLETED", { courseSlug: "chatgpt" }))).toEqual(["forloebsmester"]);
    const r = await recordEvent(s, me, "COURSE_COMPLETED", { courseSlug: "claude" });
    expect(r.unlockedBadges).toEqual([expect.objectContaining({ id: "superbruger-claude", tier: "RARE" })]);
  });

  it("certificeret and oevelsesmester", async () => {
    expect(ids(await recordEvent(memoryStore({ certificates: 1 }), me, "CERTIFICATE_EARNED", {}))).toContain("certificeret");
    const s = memoryStore();
    for (let i = 0; i < 9; i++) await recordEvent(s, me, "PRACTICE_PASSED", {});
    expect(ids(await recordEvent(s, me, "PRACTICE_PASSED", {}))).toContain("oevelsesmester");
  });

  it("ekspert: level 5", async () => {
    const s = memoryStore();
    let got: string[] = [];
    for (let i = 0; i < 75; i++) got = got.concat(ids(await recordEvent(s, me, "LESSON_COMPLETED", { lessonId: `l${i}` }, `lesson:l${i}`)));
    expect(got).toContain("ekspert");
  });

  it("inactive badges never unlock", async () => {
    const s = memoryStore();
    const r = await recordEvent(s, me, "LOGIN", {});
    expect(ids(r).some((id) => BADGE_CATALOG.find((b) => b.id === id)?.active === false)).toBe(false);
  });

  it("badges are per user", async () => {
    const s = memoryStore();
    await recordEvent(s, me, "CONNECTOR_ADDED", {});
    expect(ids(await recordEvent(s, { userId: "u2", organizationId: "o1" }, "CONNECTOR_ADDED", {}))).toContain("foerste-forbindelse");
  });
});

export type { GamEvent };
