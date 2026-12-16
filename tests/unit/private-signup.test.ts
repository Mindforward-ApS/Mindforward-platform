import { describe, expect, it } from "vitest";
import { nextOpenStep, onboardingSteps, progressPct, sideSteps, type OnboardingSnapshot } from "@/lib/config/onboarding";
import { parseServerEnv } from "@/lib/env.schema";
import { allowedAccountType, allowedKind, decideStart, type StartInput } from "@/server/orgs/start";

// PRIVAT_TILMELDING (Marco 2026-12-16: "Vi skal kun have erhverv indtil videre"): off by default = only company
// accounts are offered and created; existing private accounts keep working.

const base: StartInput = { activeOrganizationId: null, memberships: [], pendingInvitationIds: [], chosen: null, joining: false };

describe("PRIVAT_TILMELDING env switch", () => {
  const env = { APP_URL: "http://localhost:3000", DATABASE_URL: "postgresql://x@localhost/x", BETTER_AUTH_SECRET: "x".repeat(32) };
  it("is off by default and when empty", () => {
    expect(parseServerEnv(env).PRIVAT_TILMELDING).toBe(false);
    expect(parseServerEnv({ ...env, PRIVAT_TILMELDING: "" }).PRIVAT_TILMELDING).toBe(false);
    expect(parseServerEnv({ ...env, PRIVAT_TILMELDING: "0" }).PRIVAT_TILMELDING).toBe(false);
  });
  it("is on with 1", () => {
    expect(parseServerEnv({ ...env, PRIVAT_TILMELDING: "1" }).PRIVAT_TILMELDING).toBe(true);
  });
});

describe("allowedAccountType / allowedKind", () => {
  it("turns Privat into Virksomhed while private sign-up is off", () => {
    expect(allowedAccountType("PERSONAL", false)).toBe("BUSINESS");
    expect(allowedKind("privat", false)).toBe("virksomhed");
  });
  it("keeps Virksomhed and no choice as they are", () => {
    expect(allowedAccountType("BUSINESS", false)).toBe("BUSINESS");
    expect(allowedAccountType(null, false)).toBeNull();
    expect(allowedKind("virksomhed", false)).toBe("virksomhed");
    expect(allowedKind(null, false)).toBeNull();
    expect(allowedKind(undefined, false)).toBeUndefined();
  });
  it("keeps Privat while private sign-up is on", () => {
    expect(allowedAccountType("PERSONAL", true)).toBe("PERSONAL");
    expect(allowedKind("privat", true)).toBe("privat");
  });
});

describe("decideStart with private sign-up off", () => {
  it("never creates a PERSONAL org for a new user, also when Privat was stored before the switch", () => {
    expect(decideStart({ ...base, chosen: "PERSONAL", privateSignup: false })).toEqual({ kind: "business-onboarding" });
    expect(decideStart({ ...base, chosen: "BUSINESS", privateSignup: false })).toEqual({ kind: "business-onboarding" });
  });
  it("still asks first when nothing was chosen (the type step then offers only a company account)", () => {
    expect(decideStart({ ...base, privateSignup: false })).toEqual({ kind: "choose-type" });
  });
  it("an existing private account keeps working: it is opened, not replaced", () => {
    const memberships = [{ organizationId: "p1", type: "PERSONAL" as const }];
    expect(decideStart({ ...base, memberships, chosen: "PERSONAL", privateSignup: false })).toEqual({ kind: "activate", organizationId: "p1" });
    expect(decideStart({ ...base, memberships, activeOrganizationId: "p1", privateSignup: false })).toEqual({ kind: "continue" });
  });
  it("creates the PERSONAL org for Privat when the switch is on", () => {
    expect(decideStart({ ...base, chosen: "PERSONAL", privateSignup: true })).toEqual({ kind: "create-personal-org" });
  });
});

describe("the private membership step", () => {
  it("is left out of a private account's steps while private sign-up is off", () => {
    expect(onboardingSteps("privat", "FROM_SCRATCH", { membership: false })).toEqual(["tilmeld", "kode", "tilgaengelighed", "job", "start", "vaerktoej", "laering", "plan"]);
    expect(sideSteps("privat", "FROM_SCRATCH", "job", "da", { membership: false }).map((s) => s.label)).not.toContain("Medlemskab");
    expect(progressPct("privat", "plan", "FROM_SCRATCH", { membership: false })).toBe(100);
  });
  it("is kept when the switch is on, and the company flow is the same either way", () => {
    expect(onboardingSteps("privat", "FROM_SCRATCH", { membership: true })).toContain("medlemskab");
    expect(onboardingSteps("virksomhed", null, { membership: false })).toEqual(onboardingSteps("virksomhed", null));
  });
  it("is never the open step while private sign-up is off", () => {
    const snap: OnboardingSnapshot = { role: "privat", hasName: true, hasPersonalPlan: false, hasTeamSize: false, startPath: null, hasTrack: false, hasPlacementForTrack: false };
    expect(nextOpenStep({ ...snap, membershipStep: false })).toBe("start");
    expect(nextOpenStep(snap)).toBe("medlemskab");
  });
});
