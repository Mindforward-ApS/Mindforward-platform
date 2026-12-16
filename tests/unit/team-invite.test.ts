import { describe, expect, it } from "vitest";
import { checkInviteBatch, inviteCapacity, MAX_INVITES_PER_BATCH, parseEmailList } from "@/lib/team-invite";

// Indstillinger › Teams & organisationer: bulk paste and the licence count (active members + open invitations, § 10a).

const none = { memberEmails: new Set<string>(), pendingEmails: new Set<string>() };

describe("parseEmailList (bulk paste)", () => {
  it("splits on commas, semicolons, spaces and new lines; dedupes and lower-cases", () => {
    expect(parseEmailList("Anna@Firma.dk, bo@firma.dk\ncarl@firma.dk;  dora@firma.dk\n\nanna@firma.dk")).toEqual([
      "anna@firma.dk",
      "bo@firma.dk",
      "carl@firma.dk",
      "dora@firma.dk",
    ]);
  });

  it("ignores text that is not an address and handles names around addresses", () => {
    expect(parseEmailList("Anna Hansen <anna@firma.dk>, ikke-en-mail, bo@firma")).toEqual(["anna@firma.dk"]);
    expect(parseEmailList("   ")).toEqual([]);
  });
});

describe("inviteCapacity (licences in use incl. pending invitations)", () => {
  it("counts open invitations as used licences", () => {
    expect(inviteCapacity({ members: 7, pending: 3, limit: 25, readOnly: false })).toEqual({ used: 10, limit: 25, free: 15, full: false, readOnly: false });
  });

  it("is full when members + pending reach the limit, even if members alone do not", () => {
    const c = inviteCapacity({ members: 20, pending: 5, limit: 25, readOnly: false });
    expect(c.free).toBe(0);
    expect(c.full).toBe(true);
  });

  it("never reports negative free licences and treats read-only as full", () => {
    expect(inviteCapacity({ members: 30, pending: 2, limit: 25, readOnly: false }).free).toBe(0);
    expect(inviteCapacity({ members: 1, pending: 0, limit: 25, readOnly: true }).full).toBe(true);
  });
});

describe("checkInviteBatch", () => {
  it("accepts two people at once when two licences are free", () => {
    const r = checkInviteBatch("a@firma.dk, b@firma.dk", inviteCapacity({ members: 3, pending: 0, limit: 5, readOnly: false }), none);
    expect(r).toEqual({ ok: true, emails: ["a@firma.dk", "b@firma.dk"], newSeats: 2 });
  });

  it("rejects a batch larger than the free licences (pending invitations included)", () => {
    const r = checkInviteBatch("a@firma.dk\nb@firma.dk", inviteCapacity({ members: 3, pending: 1, limit: 5, readOnly: false }), none);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe("NOT_ENOUGH");
  });

  it("re-inviting a pending address or listing a member takes no new licence", () => {
    const known = { memberEmails: new Set(["m@firma.dk"]), pendingEmails: new Set(["p@firma.dk"]) };
    const full = inviteCapacity({ members: 4, pending: 1, limit: 5, readOnly: false });
    expect(checkInviteBatch("p@firma.dk, m@firma.dk", full, known)).toMatchObject({ ok: true, newSeats: 0 });
    expect(checkInviteBatch("new@firma.dk", full, known)).toMatchObject({ ok: false, reason: "FULL" });
  });

  it("rejects an empty list and more than the batch maximum", () => {
    const cap = inviteCapacity({ members: 0, pending: 0, limit: 1000, readOnly: false });
    expect(checkInviteBatch("hej", cap, none)).toMatchObject({ ok: false, reason: "EMPTY" });
    const many = Array.from({ length: MAX_INVITES_PER_BATCH + 1 }, (_, i) => `p${i}@firma.dk`).join("\n");
    expect(checkInviteBatch(many, cap, none)).toMatchObject({ ok: false, reason: "TOO_MANY" });
  });
});
