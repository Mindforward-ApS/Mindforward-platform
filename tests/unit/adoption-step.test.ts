import { describe, expect, it } from "vitest";
import { adoptionStep, nextAdoptionStep, showAdoptionRow, type AdoptionWeek } from "@/lib/adoption-step";
import { weekAnswers, weekStartOf } from "@/server/adoption/week";

// The weekly AI check-in row in Til dig (Marco 2026-12-16): shows once a week for companies, goes away when answered.
const none: AdoptionWeek = { thisWeek: null, applied: null, learnedNew: null, hasNote: false };

describe("AI check-in row in Til dig", () => {
  it("shows the first question when this week is unanswered", () => {
    expect(adoptionStep(none)).toBe(0);
    expect(showAdoptionRow(true, none)).toBe(true);
  });

  it("never shows for personal accounts or without data", () => {
    expect(showAdoptionRow(false, none)).toBe(false);
    expect(showAdoptionRow(true, null)).toBe(false);
  });

  it("'Ikke endnu' ends this week's check-in", () => {
    const a = { ...none, thisWeek: "NOT_YET" as const };
    expect(adoptionStep(a)).toBe("done");
    expect(showAdoptionRow(true, a)).toBe(false);
    expect(nextAdoptionStep(0, "NOT_YET")).toBe("done");
  });

  it("walks through the follow-up questions in the same row, then hides", () => {
    expect(nextAdoptionStep(0, "OFTEN")).toBe(1);
    expect(nextAdoptionStep(1, "YES")).toBe(2);
    expect(nextAdoptionStep(2, "ONE")).toBe(3);
    expect(nextAdoptionStep(3)).toBe("done");
    expect(adoptionStep({ ...none, thisWeek: "ONCE" })).toBe(1);
    expect(adoptionStep({ ...none, thisWeek: "ONCE", applied: "SOME" })).toBe(2);
    expect(adoptionStep({ ...none, thisWeek: "ONCE", applied: "SOME", learnedNew: "NONE" })).toBe(3);
    const all = { thisWeek: "ONCE" as const, applied: "SOME" as const, learnedNew: "NONE" as const, hasNote: true };
    expect(adoptionStep(all)).toBe("done");
    expect(showAdoptionRow(true, all)).toBe(false);
  });

  it("comes back next week: last week's answers do not count", () => {
    const rows = [{ weekStart: "2026-12-07", usage: "OFTEN" as const, applied: "YES" as const, learnedNew: "ONE" as const, note: "Referater" }];
    const lastWeek = weekStartOf(new Date("2026-12-10T12:00:00Z"));
    const thisWeek = weekStartOf(new Date("2026-12-16T12:00:00Z"));
    expect(showAdoptionRow(true, weekAnswers(rows, lastWeek))).toBe(false);
    expect(weekAnswers(rows, thisWeek)).toEqual(none);
    expect(showAdoptionRow(true, weekAnswers(rows, thisWeek))).toBe(true);
  });

  it("never passes the free text on, only whether it is written", () => {
    const rows = [{ weekStart: "2026-12-14", usage: "ONCE" as const, applied: "NO" as const, learnedNew: "NONE" as const, note: "hemmelig tekst" }];
    const a = weekAnswers(rows, "2026-12-14");
    expect(a.hasNote).toBe(true);
    expect(JSON.stringify(a)).not.toContain("hemmelig");
  });
});
