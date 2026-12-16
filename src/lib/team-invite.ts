// Pure helpers for inviting employees (client + server). The seat rule itself (docs/00 § 10a: active memberships +
// open invitations ≤ the plan's seats) is enforced on the server in src/server/orgs/invitations.ts; these helpers let
// Indstillinger › Teams & organisationer show the same numbers and stop a batch that cannot fit before it is sent.

export const MAX_INVITES_PER_BATCH = 200;
const EMAIL_RE = /[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;

/** Extracts unique, lower-cased emails from free text: one per line, comma/semicolon separated or a pasted CSV. */
export function parseEmailList(raw: string): string[] {
  const found = raw.match(EMAIL_RE) ?? [];
  return [...new Set(found.map((e) => e.toLowerCase().replace(/^[.'-]+|[.'-]+$/g, "")))].filter((e) => e.length <= 254);
}

export interface InviteCapacity {
  /** Active memberships (all roles) + open invitations. */
  used: number;
  limit: number;
  free: number;
  /** No seat left (or the subscription is read-only): inviting is not possible until seats are added or freed. */
  full: boolean;
  readOnly: boolean;
}

/** Licence usage as the seat rule counts it: open invitations take a seat until accepted or cancelled. */
export function inviteCapacity(args: { members: number; pending: number; limit: number; readOnly: boolean }): InviteCapacity {
  const used = args.members + args.pending;
  const free = Math.max(0, args.limit - used);
  return { used, limit: args.limit, free, full: args.readOnly || free === 0, readOnly: args.readOnly };
}

export type BatchCheck =
  | { ok: true; emails: string[]; newSeats: number }
  | { ok: false; reason: "EMPTY" | "TOO_MANY" | "NOT_ENOUGH" | "FULL"; emails: string[]; newSeats: number };

/**
 * Can this pasted list be sent? Members are skipped by the server and a re-invite replaces the open invitation, so
 * only addresses that are neither take a new seat (same counting as inviteByEmail).
 */
export function checkInviteBatch(
  raw: string,
  capacity: InviteCapacity,
  known: { memberEmails: ReadonlySet<string>; pendingEmails: ReadonlySet<string> },
): BatchCheck {
  const emails = parseEmailList(raw);
  const newSeats = emails.filter((e) => !known.memberEmails.has(e) && !known.pendingEmails.has(e)).length;
  if (emails.length === 0) return { ok: false, reason: "EMPTY", emails, newSeats };
  if (emails.length > MAX_INVITES_PER_BATCH) return { ok: false, reason: "TOO_MANY", emails, newSeats };
  if (newSeats > 0 && capacity.full) return { ok: false, reason: "FULL", emails, newSeats };
  if (newSeats > capacity.free) return { ok: false, reason: "NOT_ENOUGH", emails, newSeats };
  return { ok: true, emails, newSeats };
}
