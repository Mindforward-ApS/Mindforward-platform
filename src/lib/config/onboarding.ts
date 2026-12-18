import { z } from "zod";
import { b2bSeatTiers, billingRules, plans } from "./plans";

// Sign-up + onboarding (approved preview, Marco 11 Nov 2026). Pure: shared by server actions, pages and tests.
// Prices shown in onboarding live HERE (never in components). Only SINGLE (= B2C_MONTHLY) and SIZE_1_9
// (= B2B_MONTHLY) are billable today; the rest are shown and recorded but have no Stripe price yet
// (TODO(billing): Marco creates Stripe prices for FRIEND, STUDENT and SIZE_10_PLUS; ENTERPRISE is "kontakt").

const planOre = (key: "B2C_MONTHLY" | "B2B_MONTHLY") => plans.find((p) => p.key === key)?.unitAmountOre ?? 0;

export const ONBOARDING_KINDS = ["privat", "virksomhed"] as const;
export type OnboardingKind = (typeof ONBOARDING_KINDS)[number];
export const onboardingKind = z.enum(ONBOARDING_KINDS);

export const PERSONAL_PLAN_CHOICES = ["SINGLE", "FRIEND", "STUDENT"] as const;
export type PersonalPlanChoiceKey = (typeof PERSONAL_PLAN_CHOICES)[number];
export const TEAM_SIZE_BANDS = ["SIZE_1_9", "SIZE_10_PLUS", "ENTERPRISE"] as const;
export type TeamSizeBandKey = (typeof TEAM_SIZE_BANDS)[number];
export const START_PATHS = ["PLACEMENT_TEST", "FROM_SCRATCH"] as const;
export type StartPathKey = (typeof START_PATHS)[number];

/** Monthly price in øre incl. VAT (privat) / per user excl. VAT (erhverv). null = "kontakt os". */
export const onboardingPrices = {
  personal: {
    SINGLE: { totalOre: planOre("B2C_MONTHLY"), perPersonOre: planOre("B2C_MONTHLY"), billingPlanKey: "B2C_MONTHLY" as const },
    FRIEND: { totalOre: 13800, perPersonOre: 6900, billingPlanKey: null },
    // Studerende: half price (Marco 2026-12-11).
    STUDENT: { totalOre: Math.round(planOre("B2C_MONTHLY") / 2), perPersonOre: Math.round(planOre("B2C_MONTHLY") / 2), billingPlanKey: null },
  },
  team: {
    SIZE_1_9: { perUserOre: planOre("B2B_MONTHLY"), support: "chat" as const, billingPlanKey: "B2B_MONTHLY" as const },
    // 10–25 licences: from 10 % off (volume tiers in plans.ts); over 25 is ENTERPRISE (kontakt os).
    SIZE_10_PLUS: { perUserOre: Math.round(planOre("B2B_MONTHLY") * 0.9), support: "phone" as const, billingPlanKey: null },
    ENTERPRISE: { perUserOre: null, support: "phone" as const, billingPlanKey: null },
  },
} as const;

/** "69" or "34,50" — kroner without the currency word (the copy adds "kr."). */
export function formatKroner(ore: number): string {
  return new Intl.NumberFormat("da-DK", { minimumFractionDigits: ore % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 }).format(ore / 100);
}

/**
 * "Antal licenser" on Om jeres virksomhed → Organization.seatLimit (min. 5, docs/07) and the size band. The buttons are
 * the volume tiers (5, 10, 15, 20, 25) and "over 25" (kontakt os; seatLimit = the self-service maximum until a sales
 * agreement sets more). Anything else is rejected, so the seat limit is never below the minimum.
 */
export function seatChoice(raw: unknown): { seats: number; band: TeamSizeBandKey } | null {
  if (raw === "25+") return { seats: billingRules.b2bMaxSeats, band: "ENTERPRISE" };
  if (typeof raw !== "string" || !/^\d{1,3}$/.test(raw)) return null;
  const seats = Number(raw);
  if (!b2bSeatTiers.some((t) => t.minSeats === seats) || seats < billingRules.b2bMinSeats) return null;
  return { seats, band: seats < 10 ? "SIZE_1_9" : "SIZE_10_PLUS" };
}

// ── Sign-up form ──────────────────────────────────────────────────────────

/**
 * Phone → E.164. Danish numbers may be typed as 8 digits ("12 34 56 78"), with +45 or 0045; other countries
 * need a leading + or 00. Returns null when it is not a plausible number.
 */
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!/^[+\d][\d\s().-]*$/.test(trimmed)) return null;
  let digits = trimmed.replace(/[\s().-]/g, "");
  if (digits.startsWith("00")) digits = `+${digits.slice(2)}`;
  if (/^\d{8}$/.test(digits)) return `+45${digits}`;
  if (/^\+45\d{8}$/.test(digits)) return digits;
  if (/^\+[1-9]\d{6,14}$/.test(digits) && !digits.startsWith("+45")) return digits;
  return null;
}

const name = z.string().trim().min(1).max(60);

export const signupInput = z.object({
  firstName: name,
  lastName: name,
  phone: z.string().max(40).transform((v, ctx) => {
    const phone = normalizePhone(v);
    if (!phone) {
      ctx.addIssue({ code: "custom", message: "PHONE" });
      return z.NEVER;
    }
    return phone;
  }),
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  kind: onboardingKind.optional(),
});
export type SignupInput = z.infer<typeof signupInput>;

// ── Steps ─────────────────────────────────────────────────────────────────

/** Who is onboarding: a private person, a company admin creating the company, or an invited employee. */
export type OnboardingRole = "privat" | "virksomhed" | "medarbejder";

export type StepId = "type" | "navn" | "tilmeld" | "kode" | "velkommen" | "tilgaengelighed" | "job" | "medlemskab" | "firma" | "inviter" | "start" | "vaerktoej" | "test" | "laering" | "plan";

/** The steps of each flow (Marco 2026-12-11, the approved onboarding): no separate Velkommen (Du er klar! ends it),
 *  Tilgængelighed after the e-mail, Sådan lærer du bedst before the plan. The progress bar counts these.
 *  Marco 2026-12-16: a company picks its tool right after "Om jeres virksomhed", before inviting, so every colleague
 *  gets it. Marco 2026-12-18: the admin's own job comes before inviting colleagues. An employee is asked their name first and skips the tool when the company has chosen one. */
export interface StepOptions {
  /** The company has chosen its tool: an employee skips the tool step. */
  companyTool?: boolean;
  /** The private membership step (PRIVAT_TILMELDING, default on here); off while only company accounts are offered. */
  membership?: boolean;
}

export function onboardingSteps(role: OnboardingRole, path: StartPathKey | null, opts: StepOptions = {}): StepId[] {
  const test: StepId[] = path === "FROM_SCRATCH" ? [] : ["test"];
  if (role === "virksomhed") return ["tilmeld", "kode", "tilgaengelighed", "firma", "vaerktoej", "job", "inviter", "start", ...test, "laering", "plan"];
  if (role === "medarbejder") return ["navn", "tilgaengelighed", "job", "start", ...(opts.companyTool ? [] : (["vaerktoej"] as StepId[])), ...test, "laering", "plan"];
  const membership: StepId[] = opts.membership === false ? [] : ["medlemskab"];
  return ["tilmeld", "kode", "tilgaengelighed", ...membership, "job", "start", "vaerktoej", ...test, "laering", "plan"];
}

/** Names in the brown panel's step list: [name, while there, when done]. */
export const STEP_LABELS: Record<Exclude<StepId, "type" | "velkommen">, [string, string, string]> = {
  navn: ["Dit navn", "Så kollegerne kan se, hvem du er", "Navn gemt"],
  tilmeld: ["Tilmelding", "Opret din konto", "Konto oprettet"],
  kode: ["Bekræft e-mail", "Tast koden fra mailen", "E-mail bekræftet"],
  tilgaengelighed: ["Tilgængelighed", "Hvad skal vi tage hensyn til?", "Indstillinger gemt"],
  job: ["Dit job", "Branche og stilling", "Job valgt"],
  medlemskab: ["Medlemskab", "Vælg dit medlemskab", "Medlemskab valgt"],
  firma: ["Om jeres virksomhed", "Firma og antal licenser", "Virksomhed oprettet"],
  inviter: ["Invitér kolleger", "Med mail eller link", "Kolleger inviteret"],
  start: ["Dit udgangspunkt", "Vælg niveau eller start fra bunden", "Udgangspunkt valgt"],
  vaerktoej: ["Dit værktøj", "ChatGPT, Copilot eller Claude", "Værktøj valgt"],
  test: ["Niveautest", "12 spørgsmål · ca. 4 min.", "Niveau fundet"],
  laering: ["Sådan lærer du bedst", "Læs eller lyd", "Læringsstil valgt"],
  plan: ["Du er klar!", "Din plan", "Din plan"],
};

/** English labels for the step list, same keys and shape as STEP_LABELS. */
export const STEP_LABELS_EN: typeof STEP_LABELS = {
  navn: ["Your name", "So your colleagues know who you are", "Name saved"],
  tilmeld: ["Sign up", "Create your account", "Account created"],
  kode: ["Confirm email", "Enter the code from the email", "Email confirmed"],
  tilgaengelighed: ["Accessibility", "What should we keep in mind?", "Settings saved"],
  job: ["Your job", "Industry and role", "Job selected"],
  medlemskab: ["Membership", "Choose your membership", "Membership selected"],
  firma: ["About your company", "Company and number of licenses", "Company created"],
  inviter: ["Invite colleagues", "By email or link", "Colleagues invited"],
  start: ["Your starting point", "Choose a level or start from scratch", "Starting point selected"],
  vaerktoej: ["Your tool", "ChatGPT, Copilot or Claude", "Tool selected"],
  test: ["Level test", "12 questions · about 4 min.", "Level found"],
  laering: ["How you learn best", "Read or listen", "Learning style selected"],
  plan: ["You're all set", "Your plan", "Your plan"],
};

export type SideStep = { label: string; sub?: string; state: "done" | "current" | "next" };

/** The step list for the brown panel, with the current step marked. */
export function sideSteps(role: OnboardingRole, path: StartPathKey | null, current: StepId, locale: "da" | "en" = "da", opts: StepOptions = {}): SideStep[] {
  const L = locale === "en" ? STEP_LABELS_EN : STEP_LABELS;
  const steps = onboardingSteps(role, path, opts).filter((s): s is keyof typeof STEP_LABELS => s in STEP_LABELS);
  const at = steps.indexOf(current as keyof typeof STEP_LABELS);
  return steps.map((s, i) => ({ label: L[s][0], sub: i < at ? L[s][2] : L[s][1], state: i < at ? "done" : i === at ? "current" : "next" }));
}

/** Progress in percent for a step, like the preview: (index + 1) / count. "type" is 0. */
export function progressPct(role: OnboardingRole | null, step: StepId, path: StartPathKey | null, opts: StepOptions = {}): number {
  if (!role || step === "type") return 0;
  const steps = onboardingSteps(role, path, opts);
  const i = steps.indexOf(step);
  return i < 0 ? 0 : Math.round(((i + 1) / steps.length) * 100);
}

export interface OnboardingSnapshot {
  role: OnboardingRole;
  /** The user has a first name (employees who signed in with only an email are asked first). */
  hasName: boolean;
  hasPersonalPlan: boolean;
  hasTeamSize: boolean;
  startPath: StartPathKey | null;
  hasTrack: boolean;
  hasPlacementForTrack: boolean;
  /** The private membership step is offered (PRIVAT_TILMELDING); default true. */
  membershipStep?: boolean;
}

/** The first step the signed-in user still has to answer (after "velkommen"). */
export function nextOpenStep(s: OnboardingSnapshot): StepId {
  if (s.role === "medarbejder" && !s.hasName) return "navn";
  if (s.role === "privat" && !s.hasPersonalPlan && s.membershipStep !== false) return "medlemskab";
  if (s.role === "virksomhed" && !s.hasTeamSize) return "firma";
  if (s.role === "virksomhed" && !s.hasTrack) return "vaerktoej";
  if (!s.startPath) return "start";
  if (!s.hasTrack) return "vaerktoej";
  if (s.startPath === "PLACEMENT_TEST" && !s.hasPlacementForTrack) return "test";
  return "plan";
}

/** Steps reachable via ?trin= once signed in (pre-auth steps and "test" are their own pages). */
export const POST_AUTH_STEPS = ["type", "navn", "velkommen", "tilgaengelighed", "job", "medlemskab", "firma", "inviter", "start", "vaerktoej", "laering", "plan"] as const;
export type PostAuthStep = (typeof POST_AUTH_STEPS)[number];
export const isPostAuthStep = (s: unknown): s is PostAuthStep => typeof s === "string" && (POST_AUTH_STEPS as readonly string[]).includes(s);
