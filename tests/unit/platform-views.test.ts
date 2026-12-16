import { describe, expect, it } from "vitest";
import { teamState } from "@/server/platform/team";

// Read models behind the approved platform screens (Mit hold).

describe("teamState", () => {
  it("maps admin status, forløb progress and last activity to the Mit hold states", () => {
    expect(teamState("CERTIFIED", 10, 1, 0)).toBe("done");
    expect(teamState("IN_PROGRESS", 100, 19, 2)).toBe("done");
    expect(teamState("NOT_STARTED", 0, 0, null)).toBe("new");
    expect(teamState("NOT_STARTED", 5, 1, 1)).toBe("active");
    expect(teamState("IN_PROGRESS", 40, 7, 3)).toBe("active");
    expect(teamState("IN_PROGRESS", 40, 7, 4)).toBe("idle");
    expect(teamState("IN_PROGRESS", 0, 0, null)).toBe("idle");
  });
});
