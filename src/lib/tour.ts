// Sofia's guided tour (Marco 2026-12-16: "mange flere steps … anderledes for admin og medarbejder … 14 gode steps"):
// two tours of exactly 14 steps, one for employees and one for company owners/admins. Pure logic only (which tour,
// which steps, which target, when to start), so it can be unit-tested; the bubble itself is
// src/components/platform/tour/Tour.tsx and the texts are t.app.tour.
//
// Rules (audit 16 Dec, mindforward-indhold/tur/PROBLEMER.md): every step points at a real element on the current
// platform (a data-tour attribute); a step whose target is not visible (e.g. on a phone) is skipped, never shown in the
// middle of the screen; steps are grouped per page so the tour changes page as few times as possible; no autoplay.

export type TourKind = "employee" | "admin";
export type TourRole = "OWNER" | "ADMIN" | "LEARNER";
export type TourOrgType = "BUSINESS" | "PERSONAL";

/** Step ids double as the text keys in t.app.tour.employee / t.app.tour.admin. */
export const EMPLOYEE_IDS = [
  "welcome", "plan", "time", "forYou", "search", "ask", "notifications",
  "course", "modules", "lesson", "lessonSteps", "tryIt", "achievements", "settings",
] as const;
export const ADMIN_IDS = [
  "welcome", "dashboard", "adoption", "team", "checklist", "report", "dpa",
  "notifications", "tryIt", "help", "defaultCourse", "licences", "people", "invite",
] as const;
export type EmployeeStepId = (typeof EMPLOYEE_IDS)[number];
export type AdminStepId = (typeof ADMIN_IDS)[number];

export interface TourStep<Id extends string = string> {
  id: Id;
  /** Where the step lives: a pathname, optionally with the query the page needs (e.g. the Teams tab). */
  href: string;
  /** data-tour values, best first. The first one that is visible is highlighted (fallbacks for phones). */
  targets: readonly string[];
}

/** Which tour a person gets: owners and admins of a company get the admin tour; everyone else the employee tour. */
export function tourKind(orgType: TourOrgType | null | undefined, role: TourRole | null | undefined): TourKind {
  return orgType === "BUSINESS" && (role === "OWNER" || role === "ADMIN") ? "admin" : "employee";
}

/** The page each role lands on after login; the tour starts there by itself the first time. */
export const LANDING: Record<TourKind, string> = { employee: "/hjem", admin: "/virksomhed" };

/** The learner's first lesson: lesson 1.1 in the chosen tool's course (without a tool: in Forstå AI). */
export function firstLessonHref(tool: string | null | undefined): string {
  return `/forloeb/${tool || "forstaa-ai"}/1-1`;
}

const TEAMS = "/konto?fane=teams";

/** The 14 steps of a tour. Phones: the sidebar is hidden, so menu items fall back to the menu button or the profile. */
export function tourSteps(kind: "employee", opts: { lessonHref: string }): TourStep<EmployeeStepId>[];
export function tourSteps(kind: "admin", opts?: { lessonHref?: string }): TourStep<AdminStepId>[];
export function tourSteps(kind: TourKind, opts?: { lessonHref?: string }): TourStep[];
export function tourSteps(kind: TourKind, opts: { lessonHref?: string } = {}): TourStep[] {
  if (kind === "admin") {
    const A = LANDING.admin;
    const steps: Record<AdminStepId, TourStep<AdminStepId>> = {
      welcome: { id: "welcome", href: A, targets: ["admin-titel"] },
      dashboard: { id: "dashboard", href: A, targets: ["admin-faner"] },
      adoption: { id: "adoption", href: A, targets: ["admin-tal"] },
      team: { id: "team", href: A, targets: ["admin-hold"] },
      checklist: { id: "checklist", href: A, targets: ["admin-tjekliste"] },
      report: { id: "report", href: A, targets: ["admin-fane-rapport"] },
      dpa: { id: "dpa", href: A, targets: ["admin-dpa"] },
      notifications: { id: "notifications", href: A, targets: ["notif"] },
      tryIt: { id: "tryIt", href: A, targets: ["/forloeb", "admin-tjek-proev"] },
      help: { id: "help", href: A, targets: ["/hjaelp", "menu-knap"] },
      defaultCourse: { id: "defaultCourse", href: TEAMS, targets: ["standardforloeb"] },
      licences: { id: "licences", href: TEAMS, targets: ["ind-abonnement", "invite-licenser"] },
      people: { id: "people", href: TEAMS, targets: ["ventende"] },
      invite: { id: "invite", href: TEAMS, targets: ["inviter-form"] },
    };
    return ADMIN_IDS.map((id) => steps[id]);
  }
  const H = LANDING.employee;
  const lesson = opts.lessonHref ?? firstLessonHref(null);
  const steps: Record<EmployeeStepId, TourStep<EmployeeStepId>> = {
    welcome: { id: "welcome", href: H, targets: ["miwa-kort"] },
    plan: { id: "plan", href: H, targets: ["mine-kurser"] },
    time: { id: "time", href: H, targets: ["laeringstid"] },
    forYou: { id: "forYou", href: H, targets: ["til-dig"] },
    search: { id: "search", href: H, targets: ["soeg-aaben"] },
    ask: { id: "ask", href: H, targets: ["miwa"] },
    notifications: { id: "notifications", href: H, targets: ["notif"] },
    course: { id: "course", href: "/forloeb", targets: ["ku-fortsaet"] },
    modules: { id: "modules", href: "/forloeb", targets: ["ku-alle"] },
    lesson: { id: "lesson", href: lesson, targets: ["lektion-titel", "lektion-sti"] },
    lessonSteps: { id: "lessonSteps", href: lesson, targets: ["lektion-trin"] },
    tryIt: { id: "tryIt", href: lesson, targets: ["lektion-trin-try"] },
    achievements: { id: "achievements", href: lesson, targets: ["/praestationer", "menu-knap"] },
    settings: { id: "settings", href: lesson, targets: ["/konto", "menu-knap"] },
  };
  return EMPLOYEE_IDS.map((id) => steps[id]);
}

/** CSS selector for a target. */
export const selectorFor = (target: string) => `[data-tour="${target.replace(/"/g, '\\"')}"]`;

/** Is the browser on the step's page? Same pathname, and every query value the step needs (e.g. fane=teams). */
export function onStepPage(step: Pick<TourStep, "href">, pathname: string, search: string): boolean {
  const url = new URL(step.href, "http://x");
  if (url.pathname !== pathname) return false;
  const here = new URLSearchParams(search);
  for (const [k, v] of url.searchParams) if (here.get(k) !== v) return false;
  return true;
}

/** The first visible target of a step, or null. */
export function pickTarget(targets: readonly string[], visible: (target: string) => boolean): string | null {
  return targets.find((t) => visible(t)) ?? null;
}

/**
 * The next step to show from `from` in direction `dir`. Steps on the current page whose targets are all missing are
 * skipped right away; a step on another page is returned (the tour goes there and skips it if its target never shows).
 * null = nothing left in that direction.
 */
export function nextShown(
  steps: readonly TourStep[],
  from: number,
  dir: 1 | -1,
  here: { pathname: string; search: string },
  visible: (target: string) => boolean,
): number | null {
  for (let i = from + dir; i >= 0 && i < steps.length; i += dir) {
    const s = steps[i]!;
    if (!onStepPage(s, here.pathname, here.search)) return i;
    if (pickTarget(s.targets, visible)) return i;
  }
  return null;
}

/** Start by itself only once (seen is stored per user in the database), and only on the page the role lands on. */
export function shouldAutoStart(a: { kind: TourKind; seen: boolean; pathname: string; restart: boolean; resuming: boolean }): boolean {
  if (a.resuming) return false;
  if (a.restart) return true;
  return !a.seen && a.pathname === LANDING[a.kind];
}

/** The LearnerPreference column that says a tour was seen. */
export const SEEN_COLUMN = { employee: "tourEmployeeSeenAt", admin: "tourAdminSeenAt" } as const satisfies Record<TourKind, string>;

/** The step saved in sessionStorage while the tour walks across pages (the app frame re-mounts between route groups). */
export interface SavedTour { kind: TourKind; i: number; dir: 1 | -1 }
export function parseSaved(raw: string | null, kind: TourKind, total: number): SavedTour | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<SavedTour>;
    if (v.kind !== kind || typeof v.i !== "number" || !Number.isInteger(v.i) || v.i < 0 || v.i >= total) return null;
    return { kind, i: v.i, dir: v.dir === -1 ? -1 : 1 };
  } catch {
    return null;
  }
}
