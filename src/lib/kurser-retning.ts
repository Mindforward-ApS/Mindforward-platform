// Retning (Marco 2026-12-15): the tool a learner chose in the onboarding (or later in Indstillinger) decides what they
// see. Only that tool's course plus Forstå AI, everywhere: Kurser, the dashboard, search, Sofia, achievements,
// certificates, exams and direct links. Their stilling (job) picks the lessons' role variant and fills {rolle}.
// Pure rules, no database: the server reads the stored answers (src/server/kurser/retning.ts) and asks these.

export type Tool = "chatgpt" | "claude" | "copilot";
export const TOOL_KEYS: readonly Tool[] = ["chatgpt", "claude", "copilot"];
/** Where each tool lives on the web. Learners practise in their own tool (no Øvemiljø since Marco 14/12). */
export const TOOL_SITE: Record<Tool, string> = { chatgpt: "https://chatgpt.com", claude: "https://claude.ai", copilot: "https://m365.cloud.microsoft" };
/** The tool's site from its display name ("ChatGPT", "Claude", "Copilot"), or null. */
export const toolSiteByName = (name: string | null | undefined): string | null => {
  const k = name?.trim().toLowerCase() ?? "";
  const tool = TOOL_KEYS.find((t) => k.includes(t));
  return tool ? TOOL_SITE[tool] : null;
};

/** A track key from the database ("CLAUDE") as a tool, or null (also for tracks without a course, e.g. GEMINI). */
export const toolOfKey = (key: string | null | undefined): Tool | null => {
  const k = key?.toLowerCase();
  return TOOL_KEYS.find((t) => t === k) ?? null;
};

/** What the database knows about the learner's tool, in the active organization and elsewhere. */
export interface ToolFacts {
  /** OnboardingProfile.trackId in the active organization (the onboarding answer, or the latest switch). */
  profile: string | null;
  /** Active TrackEnrollments in the active organization, newest first (an admin's assignment, or a switch). */
  enrollments: readonly { key: string; updatedAt: Date }[];
  /** Organization.defaultTrackId: the tool an org admin set for new members. */
  orgDefault: string | null;
  /** The learner's onboarding profiles in their other organizations, newest first (completed ones first). */
  otherProfiles: readonly { key: string | null }[];
}

export type ToolSource = "profile" | "enrollment" | "orgDefault" | "otherOrg";

/**
 * The learner's one tool. Order:
 * 1. the onboarding/profile choice in this organization, when it is also an active enrollment (or there is none);
 * 2. otherwise the newest active enrollment (a switch in Indstillinger before 15 Dec only moved the enrollment, and an
 *    admin's invitation or join link enrolls the learner);
 * 3. the organization's default tool (set by an org admin) when the learner has not chosen;
 * 4. the choice the learner made in the onboarding of another of their organizations (Marco's account: the choice
 *    is stored on Mindforward ApS while his session is on his personal account), so nobody is asked again.
 */
export function resolveTool(f: ToolFacts): { tool: Tool; source: ToolSource } | null {
  const profile = toolOfKey(f.profile);
  const enrolled = f.enrollments.map((e) => toolOfKey(e.key)).filter((t): t is Tool => t !== null);
  if (profile && (enrolled.length === 0 || enrolled.includes(profile))) return { tool: profile, source: "profile" };
  if (enrolled[0]) return { tool: enrolled[0], source: "enrollment" };
  if (profile) return { tool: profile, source: "profile" };
  const def = toolOfKey(f.orgDefault);
  if (def) return { tool: def, source: "orgDefault" };
  const other = f.otherProfiles.map((p) => toolOfKey(p.key)).find((t): t is Tool => t !== null);
  return other ? { tool: other, source: "otherOrg" } : null;
}

/** A course is visible when it is for everyone (Forstå AI, tool null) or for the learner's tool. */
export const canSeeKursus = (kursusTool: Tool | null, chosen: Tool | null): boolean => kursusTool === null || kursusTool === chosen;

/** What a direct link to a course, lesson or exam gives: the page, or the "Du følger X-forløbet" page. */
export type KursusAccess = { ok: true } | { ok: false; chosen: Tool | null };
export const kursusAccess = (kursusTool: Tool | null, chosen: Tool | null): KursusAccess =>
  canSeeKursus(kursusTool, chosen) ? { ok: true } : { ok: false, chosen };

/** Removes search hits and other texts that name another tool than the learner's ("Claude til tekst" for a ChatGPT user). */
const TOOL_WORD: Record<Tool, RegExp> = { chatgpt: /\bchatgpt\b/i, claude: /\bclaude\b/i, copilot: /\bcopilot\b/i };
export const mentionsOtherTool = (text: string, chosen: Tool | null): boolean =>
  chosen !== null && TOOL_KEYS.some((t) => t !== chosen && TOOL_WORD[t].test(text));

// ── Role variants ───────────────────────────────────────────────────────────────────────────────────────────────

/** The role variants the lessons have (Opgave, rollevariant …). */
export type RoleVariant = "salg" | "marketing" | "oekonomi";

/**
 * Grundrolle (content/stillinger/brancher.json, every stilling has one) → lesson role variant. Jobs that work with
 * customers get the sales example, jobs that write for an audience get marketing, jobs that work with numbers and
 * purchases get økonomi. The rest (leder, IT, HR, jura, logistik …) get the general Nordlys example.
 */
export const GRUNDROLLE_VARIANT: Readonly<Record<string, RoleVariant>> = {
  saelger: "salg",
  kundeservice: "salg",
  marketing: "marketing",
  kommunikation: "marketing",
  design: "marketing",
  oekonomi: "oekonomi",
  indkoeb: "oekonomi",
  analyse: "oekonomi",
};

/** Membership.jobRole (set by an admin) → variant, used when the learner has no stilling yet. */
export const JOBROLE_VARIANT: Readonly<Record<string, RoleVariant>> = { SALES: "salg", CUSTOMER_SERVICE: "salg", FINANCE: "oekonomi" };

/** The learner's role variant: their own stilling first (it is more precise), then the admin's job role. */
export function roleVariantFor(who: { grundrolle?: string | null; jobRole?: string | null }): RoleVariant | null {
  return (who.grundrolle ? GRUNDROLLE_VARIANT[who.grundrolle] : undefined) ?? (who.jobRole ? JOBROLE_VARIANT[who.jobRole] : undefined) ?? null;
}

/** A role variant text that only says "the same material" means: keep the general example. */
export const isRealVariant = (text: string | null | undefined): text is string => Boolean(text) && !/^(Samme materiale|Same material)/i.test(text!.trim());

/**
 * The text Sofia shows: {fornavn}, {rolle} and {opgave_N} filled in. When a placeholder cannot be filled the fallback is
 * used; a greeting with the name at the start of the full text ("Hej {fornavn}.") is kept in front of the fallback, so
 * Sofia always greets the learner by name.
 */
export function fillPersonal(
  text: string,
  fallback: string,
  who: { firstName: string; role: string | null; tasks?: readonly string[] },
): string {
  const fill = (s: string) => {
    let out = s.replace(/\{fornavn\}/g, who.firstName);
    if (who.role) out = out.replace(/\{rolle\}/g, who.role);
    (who.tasks ?? []).forEach((task, i) => {
      if (task.trim()) out = out.replace(new RegExp(`\\{opgave_${i + 1}\\}`, "g"), task.trim());
    });
    return out;
  };
  if (text) {
    const full = fill(text);
    if (!/\{[a-z_0-9]+\}/.test(full)) return full;
  }
  const greeting = /^((?:Hej|Hi|Hello) \{fornavn\}[.!,]\s*)/.exec(text ?? "")?.[1];
  const fb = fill(fallback);
  if (!greeting || !who.firstName || fb.includes(who.firstName)) return fb;
  return `${fill(greeting).trimEnd()} ${fb}`.trim();
}

// ── {rolle} ─────────────────────────────────────────────────────────────────────────────────────────────────────

type Locale = "da" | "en";

/** "{rolle}" per grundrolle. The English words carry their article: the English texts read "as {rolle}". */
const ROLLE_ORD: Record<Locale, Readonly<Record<string, string>>> = {
  da: {
    leder: "leder", saelger: "sælger", kundeservice: "kundeservicemedarbejder", oekonomi: "økonomimedarbejder",
    administration: "administrativ medarbejder", projektleder: "projektleder", hr: "HR-medarbejder", marketing: "marketingmedarbejder",
    kommunikation: "kommunikationsmedarbejder", it: "IT-medarbejder", jura: "jurist", analyse: "analytiker", indkoeb: "indkøber",
    logistik: "logistikmedarbejder", teknik: "ingeniør", design: "designer", sundhed: "behandler", undervisning: "underviser",
    // Membership.jobRole (set by an admin), when there is no stilling.
    SALES: "sælger", HR: "HR-medarbejder", FINANCE: "økonomimedarbejder", CUSTOMER_SERVICE: "kundeservicemedarbejder", LEADERSHIP: "leder", OPERATIONS: "driftsmedarbejder",
  },
  en: {
    leder: "a manager", saelger: "a salesperson", kundeservice: "a customer service agent", oekonomi: "a finance professional",
    administration: "an administrative professional", projektleder: "a project manager", hr: "an HR professional", marketing: "a marketer",
    kommunikation: "a communications professional", it: "an IT professional", jura: "a legal professional", analyse: "an analyst", indkoeb: "a buyer",
    logistik: "a logistics planner", teknik: "an engineer", design: "a designer", sundhed: "a healthcare professional", undervisning: "a teacher",
    SALES: "a salesperson", HR: "an HR professional", FINANCE: "a finance professional", CUSTOMER_SERVICE: "a customer service agent", LEADERSHIP: "a manager", OPERATIONS: "an operations professional",
  },
};

/** The word for {rolle}: from the learner's stilling (grundrolle), else the admin's job role, else null. */
export function roleWord(who: { grundrolle?: string | null; jobRole?: string | null }, locale: Locale = "da"): string | null {
  return (who.grundrolle ? ROLLE_ORD[locale][who.grundrolle] : undefined) ?? (who.jobRole ? ROLLE_ORD[locale][who.jobRole] : undefined) ?? null;
}
