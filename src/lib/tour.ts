// Sofia's guided tour (Marco 2026-12-16): one flow for everyone in his order (dashboard, top bar, every sidebar page,
// every Indstillinger tab, Hjælp); company owners/admins get a few extra steps. Pure logic only (which tour,
// which steps, which target, when to start), so it can be unit-tested; the bubble itself is
// src/components/platform/tour/Tour.tsx and the texts are t.app.tour.
//
// Rules (audit 16 Dec, mindforward-indhold/tur/PROBLEMER.md): every step points at a real element on the current
// platform (a data-tour attribute); a step whose target is not visible (e.g. on a phone) is skipped, never shown in the
// middle of the screen; steps are grouped per page so the tour changes page as few times as possible; no autoplay.

export type TourKind = "employee" | "admin";
export type TourRole = "OWNER" | "ADMIN" | "LEARNER";
export type TourOrgType = "BUSINESS" | "PERSONAL";

/** Step ids double as the text keys in t.app.tour.steps. One flow for everyone (Marco 2026-12-16: "én tur, samme
 *  rækkefølge"); admins get extra steps inside Abonnement and Teams & organisationer, and the Admin-dashboard item. */
export const STEP_IDS = [
  // A. Dashboard
  "chat", "time", "plan", "streak", "tools", "forYou",
  // B. Top bar
  "search", "ask", "notifications", "profile",
  // C. Sidebar, one page at a time
  "navDashboard", "navCourses", "navPlaybook", "navCommunity", "navAchievements", "navLeaderboard", "navAdmin",
  // C. Indstillinger, one step per tab (admin extras inside Abonnement and Teams)
  "setKonto", "setLearning", "setLook", "setPrivacy",
  "setSubscription", "licStatus", "licSeats", "licAdd", "licInvoices",
  "setTeams", "teamInvite", "teamPending", "teamMembers", "teamDefault",
  "setIntegrations",
  // D. Hjælp
  "help", "helpTour",
] as const;
export type StepId = (typeof STEP_IDS)[number];
/** Steps only owners/admins of a company see. */
export const ADMIN_ONLY: readonly StepId[] = ["navAdmin", "licStatus", "licSeats", "licAdd", "licInvoices", "teamInvite", "teamPending", "teamMembers", "teamDefault"];

export interface TourStep {
  id: StepId;
  /** Where the step lives: a pathname, optionally with the query the page needs (e.g. the Teams tab). */
  href: string;
  /** data-tour values, best first. The first one that is visible is highlighted (fallbacks for phones). */
  targets: readonly string[];
  /** Open the profile menu while this step is shown. */
  menu?: boolean;
}

/** Which tour a person gets: owners and admins of a company get the admin version; everyone else the employee one. */
export function tourKind(orgType: TourOrgType | null | undefined, role: TourRole | null | undefined): TourKind {
  return orgType === "BUSINESS" && (role === "OWNER" || role === "ADMIN") ? "admin" : "employee";
}

/** The page each role lands on after login; the tour starts there by itself the first time. */
export const LANDING: Record<TourKind, string> = { employee: "/hjem", admin: "/virksomhed" };

/** The learner's first lesson: lesson 1.1 in the chosen tool's course (without a tool: in Forstå AI). */
export function firstLessonHref(tool: string | null | undefined): string {
  return `/forloeb/${tool || "forstaa-ai"}/1-1`;
}

const tab = (k: string) => `/konto?fane=${k}`;
// On phones the sidebar is hidden: a sidebar step then highlights the page it opened instead.
const PAGE = "side-indhold";

/** The tour's steps in Marco's order. `community`/`leaderboard`: whether those pages are open yet (locked items stay on
 *  the page before and point at the locked item in the sidebar). */
export function tourSteps(kind: TourKind, opts: { community?: boolean; leaderboard?: boolean } = {}): TourStep[] {
  const H = "/hjem";
  const community = opts.community ? "/community" : "/playbook";
  const leaderboard = opts.leaderboard ? "/leaderboard" : "/praestationer";
  const all: Record<StepId, Omit<TourStep, "id">> = {
    chat: { href: H, targets: ["sofia-chat", "miwa-kort"] },
    time: { href: H, targets: ["laeringstid"] },
    plan: { href: H, targets: ["mine-kurser"] },
    streak: { href: H, targets: ["streak"] },
    tools: { href: H, targets: ["vaerktoejer"] },
    forYou: { href: H, targets: ["til-dig"] },
    search: { href: H, targets: ["soeg-aaben"] },
    ask: { href: H, targets: ["miwa"] },
    notifications: { href: H, targets: ["notif"] },
    profile: { href: H, targets: ["profil-menu"], menu: true },
    navDashboard: { href: H, targets: ["/hjem", PAGE] },
    navCourses: { href: "/forloeb", targets: ["/forloeb", PAGE] },
    navPlaybook: { href: "/playbook", targets: ["/playbook", PAGE] },
    navCommunity: { href: community, targets: opts.community ? ["/community", PAGE] : ["/community"] },
    navAchievements: { href: "/praestationer", targets: ["/praestationer", PAGE] },
    navLeaderboard: { href: leaderboard, targets: opts.leaderboard ? ["/leaderboard", PAGE] : ["/leaderboard"] },
    navAdmin: { href: "/virksomhed", targets: ["/virksomhed", PAGE] },
    setKonto: { href: tab("konto"), targets: ["ind-konto"] },
    setLearning: { href: tab("laering"), targets: ["ind-laering"] },
    setLook: { href: tab("udseende"), targets: ["ind-udseende"] },
    setPrivacy: { href: tab("privatliv"), targets: ["ind-privatliv"] },
    setSubscription: { href: tab("abonnement"), targets: ["ind-abonnement"] },
    licStatus: { href: tab("abonnement"), targets: ["lic-status"] },
    licSeats: { href: tab("abonnement"), targets: ["lic-licenser"] },
    licAdd: { href: tab("abonnement"), targets: ["lic-tilfoej"] },
    licInvoices: { href: tab("abonnement"), targets: ["lic-fakturaer"] },
    setTeams: { href: tab("teams"), targets: ["ind-teams"] },
    teamInvite: { href: tab("teams"), targets: ["inviter-form"] },
    teamPending: { href: tab("teams"), targets: ["ventende"] },
    teamMembers: { href: tab("teams"), targets: ["medarbejdere"] },
    teamDefault: { href: tab("teams"), targets: ["standardforloeb"] },
    setIntegrations: { href: tab("integrationer"), targets: ["ind-integrationer"] },
    help: { href: "/hjaelp", targets: ["hjaelp-side", PAGE] },
    helpTour: { href: "/hjaelp", targets: ["hjaelp-tur", "hjaelp-side", PAGE] },
  };
  return STEP_IDS.filter((id) => kind === "admin" || !ADMIN_ONLY.includes(id)).map((id) => ({ id, ...all[id] }));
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
  steps: readonly Pick<TourStep, "href" | "targets" | "menu">[],
  from: number,
  dir: 1 | -1,
  here: { pathname: string; search: string },
  visible: (target: string) => boolean,
): number | null {
  for (let i = from + dir; i >= 0 && i < steps.length; i += dir) {
    const s = steps[i]!;
    if (!onStepPage(s, here.pathname, here.search)) return i;
    // A step that opens a menu first cannot be checked before it is shown.
    if (s.menu || pickTarget(s.targets, visible)) return i;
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
