import { describe, expect, it } from "vitest";
import { addDays, lastMonths, localDay, minutesByDay, mondayOf, weekMinutes, weeksOfMonth } from "@/lib/laeringstid";

describe("learning time", () => {
  it("sums lesson minutes per Danish day and ignores skips and exams", () => {
    const days = minutesByDay(
      [
        { itemId: "claude-1-1", completedAt: new Date("2026-12-14T22:30:00Z") }, // 23:30 in Copenhagen, the 14th
        { itemId: "claude-1-2", completedAt: new Date("2026-12-14T23:30:00Z") }, // 00:30 in Copenhagen, the 15th
        { itemId: "forstaa-ai-1-1", completedAt: new Date("2026-12-15T09:00:00Z") },
        { itemId: "skip:claude-2", completedAt: new Date("2026-12-15T09:00:00Z") },
        { itemId: "eksamen:claude-1", completedAt: new Date("2026-12-15T09:00:00Z") },
      ],
      { "claude-1-1": 7, "claude-1-2": 8, "forstaa-ai-1-1": 10 },
    );
    expect(days).toEqual({ "2026-12-14": 7, "2026-12-15": 18 });
  });

  it("is empty without finished lessons", () => {
    expect(minutesByDay([], { "claude-1-1": 7 })).toEqual({});
    expect(weekMinutes({}, "2026-12-15")).toBe(0);
  });

  it("uses the Danish calendar day", () => {
    expect(localDay(new Date("2026-12-31T23:30:00Z"))).toBe("2027-01-01");
  });

  it("builds Monday–Sunday weeks that touch the month", () => {
    const weeks = weeksOfMonth(2026, 11); // December 2026: the 1st is a Tuesday
    expect(weeks[0]![0]).toBe("2026-11-30");
    expect(weeks.at(-1)!.at(-1)).toBe("2027-01-03");
    expect(weeks).toHaveLength(5);
    expect(weeks.some((w) => w.includes("2026-12-15"))).toBe(true);
  });

  it("counts this week's minutes only", () => {
    expect(mondayOf("2026-12-15")).toBe("2026-12-14");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(weekMinutes({ "2026-12-13": 30, "2026-12-14": 7, "2026-12-20": 5 }, "2026-12-15")).toBe(12);
  });

  it("lists this month and the months before it", () => {
    expect(lastMonths("2026-01-10", 3)).toEqual([{ year: 2026, month: 0 }, { year: 2025, month: 11 }, { year: 2025, month: 10 }]);
  });
});
