import { describe, expect, it } from "vitest";
import { accountTypeOf, decideStart, isJoinPath, preferredMembership, type StartInput } from "@/server/orgs/start";

const base: StartInput = { activeOrganizationId: null, memberships: [], pendingInvitationIds: [], chosen: null, joining: false };
const personal = (id: string) => ({ organizationId: id, type: "PERSONAL" as const });
const business = (id: string) => ({ organizationId: id, type: "BUSINESS" as const });

describe("decideStart (Marco 2026-12-16: start with exactly what you chose)", () => {
  it("never creates a PERSONAL org for a user who has chosen nothing: asks Privat or Virksomhed", () => {
    expect(decideStart(base)).toEqual({ kind: "choose-type" });
  });

  it("creates the PERSONAL org only when Privat was chosen", () => {
    expect(decideStart({ ...base, chosen: "PERSONAL" })).toEqual({ kind: "create-personal-org" });
  });

  it("a business sign-up without a company goes to the business onboarding, never to a PERSONAL org", () => {
    expect(decideStart({ ...base, chosen: "BUSINESS" })).toEqual({ kind: "business-onboarding" });
  });

  it("someone on the way to an invitation or join link gets no org of their own", () => {
    expect(decideStart({ ...base, joining: true })).toEqual({ kind: "follow-next" });
    expect(decideStart({ ...base, joining: true, chosen: "PERSONAL" })).toEqual({ kind: "follow-next" });
  });

  it("sends an invited user to the invitation instead of creating anything", () => {
    expect(decideStart({ ...base, pendingInvitationIds: ["inv-1", "inv-2"] })).toEqual({ kind: "open-invitation", invitationId: "inv-1" });
    expect(decideStart({ ...base, chosen: "BUSINESS", pendingInvitationIds: ["inv-1"] })).toEqual({ kind: "open-invitation", invitationId: "inv-1" });
  });

  it("keeps a valid active organization", () => {
    expect(decideStart({ ...base, activeOrganizationId: "o1", memberships: [personal("o1")] })).toEqual({ kind: "continue" });
  });

  it("switches to a membership when the active org is missing or no longer valid", () => {
    expect(decideStart({ ...base, activeOrganizationId: "gone", memberships: [personal("o2")] })).toEqual({ kind: "activate", organizationId: "o2" });
  });

  it("an existing membership wins over a pending invitation", () => {
    expect(decideStart({ ...base, memberships: [business("o3")], pendingInvitationIds: ["inv"] })).toEqual({ kind: "activate", organizationId: "o3" });
  });

  it("a new session opens the chosen type, otherwise the company, not the oldest private account", () => {
    const both = [personal("p"), business("b")];
    expect(decideStart({ ...base, memberships: both })).toEqual({ kind: "activate", organizationId: "b" });
    expect(decideStart({ ...base, memberships: both, chosen: "BUSINESS" })).toEqual({ kind: "activate", organizationId: "b" });
    expect(decideStart({ ...base, memberships: both, chosen: "PERSONAL" })).toEqual({ kind: "activate", organizationId: "p" });
    expect(preferredMembership([personal("p1"), personal("p2")], null)).toBe("p1");
    expect(preferredMembership([], "BUSINESS")).toBeNull();
  });
});

describe("isJoinPath / accountTypeOf", () => {
  it("recognises invitation and join-link paths only", () => {
    expect(isJoinPath("/invitation/abc")).toBe(true);
    expect(isJoinPath("/deltag/tok123")).toBe(true);
    expect(isJoinPath("/deltag/")).toBe(false);
    expect(isJoinPath("/hjem")).toBe(false);
    expect(isJoinPath(null)).toBe(false);
  });

  it("maps the form values to the stored account type", () => {
    expect(accountTypeOf("privat")).toBe("PERSONAL");
    expect(accountTypeOf("virksomhed")).toBe("BUSINESS");
    expect(accountTypeOf("x")).toBeNull();
    expect(accountTypeOf(null)).toBeNull();
  });
});

describe("needsProfile (connector recommendations step after login)", () => {
  it("asks once: only when there is no profile and it was not skipped", async () => {
    const { needsProfile } = await import("@/server/orgs/start");
    expect(needsProfile(null)).toBe(true);
    expect(needsProfile({ completedAt: null, skippedAt: null })).toBe(true);
    expect(needsProfile({ completedAt: new Date(), skippedAt: null })).toBe(false);
    expect(needsProfile({ completedAt: null, skippedAt: new Date() })).toBe(false);
  });
});
