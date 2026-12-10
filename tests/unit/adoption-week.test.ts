import { describe, expect, it } from "vitest";
import { lastWeeks, weekStartOf, weeksUsed } from "@/server/adoption/week";

describe("AI-adoption weeks (Copenhagen time)", () => {
  it("returns the Monday of the week", () => {
    expect(weekStartOf(new Date("2026-12-10T12:00:00Z"))).toBe("2026-12-07"); // Thursday
    expect(weekStartOf(new Date("2026-12-07T08:00:00Z"))).toBe("2026-12-07"); // Monday
    expect(weekStartOf(new Date("2026-12-13T21:00:00Z"))).toBe("2026-12-07"); // Sunday 22:00 in Copenhagen
  });

  it("Sunday 23:30 UTC is already Monday in Copenhagen", () => {
    expect(weekStartOf(new Date("2026-12-13T23:30:00Z"))).toBe("2026-12-14");
  });

  it("lists the last weeks, newest first", () => {
    expect(lastWeeks(new Date("2026-12-10T12:00:00Z"), 4)).toEqual(["2026-12-07", "2026-11-30", "2026-11-23", "2026-11-16"]);
  });

  it("counts only weeks where AI was used", () => {
    const weeks = ["2026-12-07", "2026-11-30", "2026-11-23", "2026-11-16"];
    const answers = [
      { weekStart: "2026-12-07", usage: "OFTEN" as const },
      { weekStart: "2026-11-30", usage: "NOT_YET" as const },
      { weekStart: "2026-11-23", usage: "ONCE" as const },
      { weekStart: "2026-11-09", usage: "OFTEN" as const },
    ];
    expect(weeksUsed(answers, weeks)).toBe(2);
  });
});
