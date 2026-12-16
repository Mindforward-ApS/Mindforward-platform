import { describe, expect, it } from "vitest";
import { daApp } from "@/lib/i18n/da-app";
import { enApp } from "@/lib/i18n/en-app";
import {
  ADMIN_IDS, EMPLOYEE_IDS, LANDING, SEEN_COLUMN, firstLessonHref, nextShown, onStepPage, parseSaved, pickTarget,
  shouldAutoStart, tourKind, tourSteps,
} from "@/lib/tour";

const lessonHref = "/forloeb/chatgpt/1-1";

describe("tour: role → tour", () => {
  it("gives company owners and admins the admin tour", () => {
    expect(tourKind("BUSINESS", "OWNER")).toBe("admin");
    expect(tourKind("BUSINESS", "ADMIN")).toBe("admin");
  });
  it("gives employees and personal accounts the employee tour", () => {
    expect(tourKind("BUSINESS", "LEARNER")).toBe("employee");
    expect(tourKind("PERSONAL", "OWNER")).toBe("employee");
    expect(tourKind(null, null)).toBe("employee");
  });
  it("lands each role on its own start page", () => {
    expect(LANDING).toEqual({ employee: "/hjem", admin: "/virksomhed" });
  });
});

describe("tour: steps", () => {
  const employee = tourSteps("employee", { lessonHref });
  const admin = tourSteps("admin");

  it("has exactly 14 steps in each tour", () => {
    expect(employee).toHaveLength(14);
    expect(admin).toHaveLength(14);
    expect(employee.map((s) => s.id)).toEqual([...EMPLOYEE_IDS]);
    expect(admin.map((s) => s.id)).toEqual([...ADMIN_IDS]);
  });

  it("starts each tour on the page the role lands on", () => {
    expect(employee[0]!.href).toBe("/hjem");
    expect(admin[0]!.href).toBe("/virksomhed");
  });

  it("gives every step at least one target", () => {
    for (const s of [...employee, ...admin]) expect(s.targets.length, s.id).toBeGreaterThan(0);
  });

  it("groups steps per page (few page changes, never back to a page it left)", () => {
    const pages = (steps: { href: string }[]) => steps.map((s) => s.href).filter((h, n, a) => n === 0 || a[n - 1] !== h);
    expect(pages(employee)).toEqual(["/hjem", "/forloeb", lessonHref]);
    expect(pages(admin)).toEqual(["/virksomhed", "/konto?fane=teams"]);
  });

  it("ends the employee tour in lesson 1.1 and the admin tour at the invite form", () => {
    expect(employee.at(-1)!.href).toBe(lessonHref);
    expect(admin.at(-1)!.targets).toContain("inviter-form");
  });

  it("never points at removed or locked places (sandbox, Playbook, streak, badges)", () => {
    const all = [...employee, ...admin].flatMap((s) => [s.href, ...s.targets]).join(" ");
    for (const gone of ["sandkasse", "playbook", "pb-", "streak", "badges", "leaderboard", "community"]) expect(all).not.toContain(gone);
  });

  it("uses lesson 1.1 of the chosen tool (or Forstå AI without one)", () => {
    expect(firstLessonHref("claude")).toBe("/forloeb/claude/1-1");
    expect(firstLessonHref(null)).toBe("/forloeb/forstaa-ai/1-1");
  });
});

describe("tour: page and target resolution", () => {
  it("matches the pathname and the query the step needs", () => {
    const teams = { href: "/konto?fane=teams" };
    expect(onStepPage(teams, "/konto", "fane=teams")).toBe(true);
    expect(onStepPage(teams, "/konto", "")).toBe(false);
    expect(onStepPage(teams, "/konto", "fane=konto")).toBe(false);
    expect(onStepPage({ href: "/hjem" }, "/hjem", "x=1")).toBe(true);
    expect(onStepPage({ href: "/hjem" }, "/forloeb", "")).toBe(false);
  });

  it("picks the first visible target (phone fallbacks)", () => {
    expect(pickTarget(["/konto", "menu-knap"], (t) => t === "menu-knap")).toBe("menu-knap");
    expect(pickTarget(["/konto", "menu-knap"], () => true)).toBe("/konto");
    expect(pickTarget(["/konto"], () => false)).toBeNull();
  });

  it("skips steps on this page whose target is missing (e.g. search and learning time on a phone)", () => {
    const steps = tourSteps("employee", { lessonHref });
    const phone = (t: string) => !["laeringstid", "soeg-aaben"].includes(t);
    const here = { pathname: "/hjem", search: "" };
    expect(nextShown(steps, 1, 1, here, phone)).toBe(3); // plan → (time skipped) → forYou
    expect(nextShown(steps, 3, 1, here, phone)).toBe(5); // forYou → (search skipped) → ask
    expect(nextShown(steps, 5, -1, here, phone)).toBe(3); // back: ask → forYou
  });

  it("returns a step on another page without checking it (it is checked after the page opens)", () => {
    const steps = tourSteps("employee", { lessonHref });
    expect(nextShown(steps, 6, 1, { pathname: "/hjem", search: "" }, () => true)).toBe(7);
    expect(nextShown(steps, 6, 1, { pathname: "/hjem", search: "" }, () => false)).toBe(7);
  });

  it("returns null at either end", () => {
    const steps = tourSteps("admin");
    expect(nextShown(steps, 13, 1, { pathname: "/konto", search: "fane=teams" }, () => true)).toBeNull();
    expect(nextShown(steps, 0, -1, { pathname: "/virksomhed", search: "" }, () => true)).toBeNull();
  });
});

describe("tour: when it starts and what is remembered", () => {
  it("starts by itself once, only on the landing page", () => {
    expect(shouldAutoStart({ kind: "employee", seen: false, pathname: "/hjem", restart: false, resuming: false })).toBe(true);
    expect(shouldAutoStart({ kind: "admin", seen: false, pathname: "/virksomhed", restart: false, resuming: false })).toBe(true);
    expect(shouldAutoStart({ kind: "admin", seen: false, pathname: "/hjem", restart: false, resuming: false })).toBe(false);
    expect(shouldAutoStart({ kind: "employee", seen: true, pathname: "/hjem", restart: false, resuming: false })).toBe(false);
  });

  it("can always be started again (Hjælp › Kom i gang), also when seen", () => {
    expect(shouldAutoStart({ kind: "employee", seen: true, pathname: "/hjaelp", restart: true, resuming: false })).toBe(true);
  });

  it("stores seen per tour in its own column", () => {
    expect(SEEN_COLUMN).toEqual({ employee: "tourEmployeeSeenAt", admin: "tourAdminSeenAt" });
  });

  it("only resumes a saved step of the same tour", () => {
    expect(parseSaved(JSON.stringify({ kind: "admin", i: 10, dir: 1 }), "admin", 14)).toEqual({ kind: "admin", i: 10, dir: 1 });
    expect(parseSaved(JSON.stringify({ kind: "admin", i: 10, dir: -1 }), "admin", 14)?.dir).toBe(-1);
    expect(parseSaved(JSON.stringify({ kind: "admin", i: 10 }), "employee", 14)).toBeNull();
    expect(parseSaved(JSON.stringify({ kind: "admin", i: 14 }), "admin", 14)).toBeNull();
    expect(parseSaved("not json", "admin", 14)).toBeNull();
    expect(parseSaved(null, "admin", 14)).toBeNull();
  });
});

describe("tour: texts", () => {
  type Tour = { employee: Record<string, { title: string; text: string }>; admin: Record<string, { title: string; text: string }> };
  const texts = (m: { tour: Tour }) => [...Object.values(m.tour.employee), ...Object.values(m.tour.admin)];

  it("has a text for every step in Danish and English", () => {
    for (const m of [daApp, enApp]) {
      expect(Object.keys(m.tour.employee)).toEqual([...EMPLOYEE_IDS]);
      expect(Object.keys(m.tour.admin)).toEqual([...ADMIN_IDS]);
    }
  });

  it("keeps bubbles short and calm: at most two sentences, no exclamation marks", () => {
    for (const m of [daApp, enApp]) {
      for (const { title, text } of texts(m)) {
        expect(`${title} ${text}`).not.toMatch(/!/);
        expect(text.split(/(?<=\.)\s+/).length, text).toBeLessThanOrEqual(2);
      }
    }
  });

  it("never says kurser, XP, streak, badges, sandbox or Playbook", () => {
    const all = texts(daApp).map((x) => `${x.title} ${x.text}`).join(" ").toLowerCase();
    for (const word of ["kursus", "kurser", "xp", "niveau", "streak", "badge", "øvemiljø", "sandkasse", "playbook", "eksamen"]) expect(all).not.toContain(word);
  });

  it("has Sofia introduce herself only once per tour", () => {
    for (const m of [daApp]) {
      const intro = (group: Record<string, { title: string; text: string }>) => Object.values(group).filter((x) => /jeg er sofia|jeg hedder sofia/i.test(`${x.title} ${x.text}`)).length;
      expect(intro(m.tour.admin)).toBe(1);
      // The employee meets Sofia on the dashboard card ("Jeg er Sofia …"), so the tour does not say it again.
      expect(intro(m.tour.employee)).toBe(0);
    }
  });
});
