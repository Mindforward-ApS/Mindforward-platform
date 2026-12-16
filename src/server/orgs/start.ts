// Pure decision for the post-login /start step. Marco 2026-12-16: "Når man opretter en profil, skal man starte præcis
// med det, man har valgt: virksomhedskonto eller privat konto." So an organization is only created for what the user
// chose: PERSONAL right away, BUSINESS on "Om jeres virksomhed" (the onboarding), an employee joins the company's org.
// Nobody gets an automatic "Personlig konto" any more (this replaces the M1 safety net in docs/OPEN-QUESTIONS.md).

export type AccountType = "PERSONAL" | "BUSINESS";

export interface StartInput {
  activeOrganizationId: string | null;
  /** Active (not deactivated) memberships, oldest first. */
  memberships: { organizationId: string; type: AccountType }[];
  /** Pending, unexpired invitations for the user's email, oldest first. */
  pendingInvitationIds: string[];
  /** The account type chosen at sign-up (User.signupAccountType); null = not chosen yet. */
  chosen: AccountType | null;
  /** The user is on the way to an invitation or a join link (?next=/invitation/… or /deltag/…). */
  joining: boolean;
  /** PRIVAT_TILMELDING: new private accounts may be created. Off = only company accounts (existing ones keep working). */
  privateSignup?: boolean;
}

export type StartDecision =
  | { kind: "continue" }
  | { kind: "activate"; organizationId: string }
  | { kind: "open-invitation"; invitationId: string }
  | { kind: "create-personal-org" }
  /** Chose Virksomhed but has no company yet: the onboarding creates it on "Om jeres virksomhed". */
  | { kind: "business-onboarding" }
  /** Going to an invitation / join link: no organization of their own, the company's org comes from there. */
  | { kind: "follow-next" }
  /** Nothing chosen (e.g. "Log ind" with a new email, SSO without a choice): ask Privat or Virksomhed first. */
  | { kind: "choose-type" };

/** The membership to open when the session has none: the chosen type first, then a company, then the oldest. */
export function preferredMembership(memberships: StartInput["memberships"], chosen: AccountType | null): string | null {
  const pick = (chosen && memberships.find((m) => m.type === chosen)) ?? memberships.find((m) => m.type === "BUSINESS") ?? memberships[0];
  return pick?.organizationId ?? null;
}

export function decideStart(input: StartInput): StartDecision {
  if (input.activeOrganizationId && input.memberships.some((m) => m.organizationId === input.activeOrganizationId)) {
    return { kind: "continue" };
  }
  const preferred = preferredMembership(input.memberships, input.chosen);
  if (preferred) return { kind: "activate", organizationId: preferred };
  const invitation = input.pendingInvitationIds[0];
  if (invitation) return { kind: "open-invitation", invitationId: invitation };
  if (input.joining) return { kind: "follow-next" };
  const chosen = allowedAccountType(input.chosen, input.privateSignup ?? true);
  if (chosen === "PERSONAL") return { kind: "create-personal-org" };
  if (chosen === "BUSINESS") return { kind: "business-onboarding" };
  return { kind: "choose-type" };
}

/** Paths that bring the user into a company (invitation by mail, shared join link). */
export function isJoinPath(next: string | null | undefined): boolean {
  return typeof next === "string" && /^\/(invitation|deltag)\/[^/?#]+/.test(next);
}

/**
 * The account type a new user may start with. While private sign-up is off (PRIVAT_TILMELDING=0, Marco 2026-12-16:
 * "Vi skal kun have erhverv indtil videre") a Privat choice — from a form, an old link or a choice stored before the
 * switch — becomes Virksomhed. Users who already have a private organization are not affected.
 */
export function allowedAccountType(type: AccountType | null, privateSignup: boolean): AccountType | null {
  return type === "PERSONAL" && !privateSignup ? "BUSINESS" : type;
}

/** A sign-up kind from a form or URL, with "privat" turned into "virksomhed" while private sign-up is off. */
export function allowedKind<K extends "privat" | "virksomhed" | null | undefined>(kind: K, privateSignup: boolean): K | "virksomhed" {
  return kind === "privat" && !privateSignup ? "virksomhed" : kind;
}

/** "privat" / "virksomhed" (forms, URLs) → the stored account type. */
export function accountTypeOf(kind: string | null | undefined): AccountType | null {
  return kind === "privat" ? "PERSONAL" : kind === "virksomhed" ? "BUSINESS" : null;
}

/** After login: show the work-profile step (industry → connector recommendations) once, unless done or skipped. */
export function needsProfile(profile: { completedAt: Date | null; skippedAt: Date | null } | null): boolean {
  return !profile || (!profile.completedAt && !profile.skippedAt);
}
