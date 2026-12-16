import { describe, expect, it } from "vitest";
import { daApp } from "@/lib/i18n/da-app";
import { enApp } from "@/lib/i18n/en-app";
import {
  ADMIN_ONLY, LANDING, SEEN_COLUMN, STEP_IDS, firstLessonHref, nextShown, onStepPage, parseSaved, pickTarget,
  shouldAutoStart, tourKind, tourSteps,
} from "@/lib/tour";

describe("tour: role → tour", () => {
  it("gives company owners and admins the admin version", () => {
    expect(tourKind("BUSINESS", "OWNER")).toBe("admin");
    expect(tourKind("BUSINESS", "ADMIN")).toBe("admin");
  });
  it("gives employees and personal accounts the employee version", () => {
    expect(tourKind("BUSINESS", "LEARNER")).toBe("employee");
    expect(tourKind("PERSONAL", "OWNER")).toBe("employee");
    expect(tourKind(null, null)).toBe("employee");
  });
  it("lands each role on its own start page", () => {
    expect(LANDING).toEqual({ employee: "/hjem", admin: "/virksomhed" });
  });
});

describe("tour: one flow in Marco's order", () => {
  const employee = tourSteps("employee");
  const admin = tourSteps("admin");

  it("is the same flow for everyone; admins only get extra steps", () => {
    expect(admin.map((s) => s.id)).toEqual([...STEP_IDS]);
    expect(employee.map((s) => s.id)).toEqual(STEP_IDS.filter((id) => !ADMIN_ONLY.includes(id)));
    expect(employee).toHaveLength(25);
    expect(admin).toHaveLength(34);
  });

  it("keeps the admin extras inside Abonnement, Teams & organisationer and the Admin-dashboard item", () => {
    const at = (id: string) => admin.find((s) => s.id === id)!.href;
    for (const id of ["licStatus", "licSeats", "licAdd", "licInvoices"]) expect(at(id)).toBe("/konto?fane=abonnement");
    for (const id of ["teamInvite", "teamPending", "teamMembers", "teamDefault"]) expect(at(id)).toBe("/konto?fane=teams");
    expect(at("navAdmin")).toBe("/virksomhed");
  });

  it("goes dashboard → top bar → sidebar pages → every settings tab → Hjælp", () => {
    const ids = employee.map((s) => s.id);
    expect(ids.slice(0, 6)).toEqual(["chat", "time", "plan", "streak", "tools", "forYou"]);
    expect(ids.slice(6, 10)).toEqual(["search", "ask", "notifications", "profile"]);
    expect(ids.slice(-2)).toEqual(["help", "helpTour"]);
    const tabs = employee.filter((s) => s.href.startsWith("/konto?fane=")).map((s) => new URL(s.href, "http://x").searchParams.get("fane"));
    expect([...new Set(tabs)]).toEqual(["konto", "laering", "udseende", "privatliv", "abonnement", "teams", "integrationer"]);
    expect(employee.at(-1)!.href).toBe("/hjaelp");
  });

  it("opens the profile menu on the profile step only", () => {
    expect(employee.filter((s) => s.menu).map((s) => s.id)).toEqual(["profile"]);
  });

  it("points at the locked sidebar item while Community and Leaderboard are closed, and opens them when they are", () => {
    const closed = tourSteps("employee", { community: false, leaderboard: false });
    expect(closed.find((s) => s.id === "navCommunity")).toMatchObject({ href: "/playbook", targets: ["/community"] });
    expect(closed.find((s) => s.id === "navLeaderboard")).toMatchObject({ href: "/praestationer", targets: ["/leaderboard"] });
    const open = tourSteps("employee", { community: true, leaderboard: true });
    expect(open.find((s) => s.id === "navCommunity")!.href).toBe("/community");
    expect(open.find((s) => s.id === "navLeaderboard")!.href).toBe("/leaderboard");
  });

  it("gives every step a target, and sidebar pages a page fallback for phones", () => {
    for (const s of admin) expect(s.targets.length, s.id).toBeGreaterThan(0);
    for (const id of ["navDashboard", "navCourses", "navPlaybook", "navAchievements", "navAdmin"]) expect(admin.find((s) => s.id === id)!.targets).toContain("side-indhold");
  });

  it("never points at removed places (sandbox)", () => {
    const all = admin.flatMap((s) => [s.href, ...s.targets]).join(" ");
    expect(all).not.toContain("sandkasse");
  });

  it("ends in lesson 1.1 of the chosen tool (or Forstå AI without one)", () => {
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
    expect(pickTarget(["/forloeb", "side-indhold"], (t) => t === "side-indhold")).toBe("side-indhold");
    expect(pickTarget(["/forloeb", "side-indhold"], () => true)).toBe("/forloeb");
    expect(pickTarget(["/konto"], () => false)).toBeNull();
  });

  it("skips steps on this page whose target is missing (e.g. learning time, streak and search on a phone)", () => {
    const steps = tourSteps("employee");
    const phone = (t: string) => !["laeringstid", "streak", "soeg-aaben"].includes(t);
    const here = { pathname: "/hjem", search: "" };
    expect(nextShown(steps, 0, 1, here, phone)).toBe(2); // chat → (time) → plan
    expect(nextShown(steps, 2, 1, here, phone)).toBe(4); // plan → (streak) → tools
    expect(nextShown(steps, 5, 1, here, phone)).toBe(7); // forYou → (search) → ask
    expect(nextShown(steps, 7, -1, here, phone)).toBe(5); // back: ask → forYou
  });

  it("never skips the profile step, whose menu only opens when the step is shown", () => {
    const steps = tourSteps("employee");
    const closed = (t: string) => t !== "profil-menu";
    expect(nextShown(steps, 8, 1, { pathname: "/hjem", search: "" }, closed)).toBe(9);
  });

  it("skips the employee's missing Abonnement tab and locked items without a page change", () => {
    const steps = tourSteps("employee");
    const i = steps.findIndex((s) => s.id === "setSubscription");
    const noTab = (t: string) => t !== "ind-abonnement";
    // On the Privatliv tab: the next step is on another tab (another URL), so it is returned and checked after it opens.
    expect(nextShown(steps, i - 1, 1, { pathname: "/konto", search: "fane=privatliv" }, noTab)).toBe(i);
    // Already on the Abonnement tab but no such tab: skipped right away.
    expect(nextShown(steps, i - 1, 1, { pathname: "/konto", search: "fane=abonnement" }, noTab)).toBe(i + 1);
  });

  it("returns null at either end", () => {
    const steps = tourSteps("admin");
    expect(nextShown(steps, steps.length - 1, 1, { pathname: "/hjaelp", search: "" }, () => true)).toBeNull();
    expect(nextShown(steps, 0, -1, { pathname: "/hjem", search: "" }, () => true)).toBeNull();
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

  it("stores seen per version in its own column", () => {
    expect(SEEN_COLUMN).toEqual({ employee: "tourEmployeeSeenAt", admin: "tourAdminSeenAt" });
  });

  it("only resumes a saved step of the same version", () => {
    expect(parseSaved(JSON.stringify({ kind: "admin", i: 10, dir: 1 }), "admin", 34)).toEqual({ kind: "admin", i: 10, dir: 1 });
    expect(parseSaved(JSON.stringify({ kind: "admin", i: 10, dir: -1 }), "admin", 34)?.dir).toBe(-1);
    expect(parseSaved(JSON.stringify({ kind: "admin", i: 10 }), "employee", 25)).toBeNull();
    expect(parseSaved(JSON.stringify({ kind: "admin", i: 34 }), "admin", 34)).toBeNull();
    expect(parseSaved("not json", "admin", 34)).toBeNull();
    expect(parseSaved(null, "admin", 34)).toBeNull();
  });
});

describe("tour: texts", () => {
  type Words = Record<string, { title: string; text: string }>;
  const all = (m: { tour: { steps: Words } }) => Object.values(m.tour.steps);

  it("has a text for every step in Danish and English", () => {
    for (const m of [daApp, enApp]) expect(Object.keys(m.tour.steps)).toEqual([...STEP_IDS]);
  });

  it("keeps bubbles short and calm: at most two sentences, no exclamation marks", () => {
    for (const m of [daApp, enApp] as { tour: { steps: Words } }[]) {
      for (const { title, text } of all(m)) {
        expect(`${title} ${text}`).not.toMatch(/!/);
        expect(text.split(/(?<=\.)\s+/).length, text).toBeLessThanOrEqual(2);
      }
    }
  });

  it("never says kurser, XP, levels, badges or sandbox", () => {
    const words = all(daApp as { tour: { steps: Words } }).map((x) => `${x.title} ${x.text}`).join(" ").toLowerCase();
    for (const word of ["kursus", "kurser", "xp", "niveau", "badge", "øvemiljø", "sandkasse"]) expect(words).not.toContain(word);
  });

  it("does not have Sofia introduce herself again (the dashboard card already does)", () => {
    const words = all(daApp as { tour: { steps: Words } }).map((x) => `${x.title} ${x.text}`).join(" ");
    expect(words).not.toMatch(/jeg er sofia|jeg hedder sofia/i);
  });
});
