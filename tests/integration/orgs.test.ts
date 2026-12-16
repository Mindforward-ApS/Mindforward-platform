import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { createBusinessOrg, chooseAccountType, runStart, startChosenAccount } from "@/server/orgs/service";
import { resolvePostLogin } from "@/server/orgs/post-login";
import { addMember, makeOrg, makeSession, makeUser, testDb } from "./helpers";

async function startFor(user: { id: string; email: string; name: string }, sessionId: string, next: string | null = null) {
  const session = await testDb().session.findUniqueOrThrow({ where: { id: sessionId } });
  return runStart(testDb(), { user, sessionId, activeOrganizationId: session.activeOrganizationId, next });
}

const orgsOf = (userId: string) =>
  testDb().membership.findMany({ where: { userId, deactivatedAt: null, organization: { deletedAt: null } }, include: { organization: true } });

describe("runStart (Marco 2026-12-16: start with exactly what you chose)", () => {
  it("Privat: a PERSONAL org with 1 seat and the OWNER role, activated", async () => {
    const user = await makeUser();
    await chooseAccountType(testDb(), user.id, "PERSONAL");
    const s = await makeSession(user.id);
    expect(await startFor(user, s.id)).toMatchObject({ redirectTo: "/konto" });
    const memberships = await orgsOf(user.id);
    expect(memberships).toHaveLength(1);
    expect(memberships[0]).toMatchObject({ role: "OWNER", organization: { type: "PERSONAL", seatLimit: 1 } });
    expect((await testDb().session.findUniqueOrThrow({ where: { id: s.id } })).activeOrganizationId).toBe(memberships[0]?.organizationId);
    expect(await testDb().auditLog.count({ where: { action: "ORG_CREATED", actorUserId: user.id } })).toBe(1);
  });

  it("is idempotent: a second start does not create a second PERSONAL org", async () => {
    const user = await makeUser();
    await chooseAccountType(testDb(), user.id, "PERSONAL");
    const s = await makeSession(user.id);
    await startFor(user, s.id);
    await startFor(user, s.id);
    expect(await testDb().membership.count({ where: { userId: user.id } })).toBe(1);
  });

  it("nothing chosen (Log ind with a new email): no organization, asked Privat or Virksomhed", async () => {
    const user = await makeUser();
    const s = await makeSession(user.id);
    expect(await startFor(user, s.id)).toEqual({ redirectTo: "/kom-i-gang?trin=type" });
    expect(await testDb().membership.count({ where: { userId: user.id } })).toBe(0);
  });

  it("Virksomhed without a company yet: no PERSONAL org, back to the business onboarding (also on a later login)", async () => {
    const user = await makeUser();
    await chooseAccountType(testDb(), user.id, "BUSINESS");
    for (let i = 0; i < 2; i++) {
      const s = await makeSession(user.id);
      expect(await startFor(user, s.id)).toEqual({ redirectTo: "/kom-i-gang?trin=tilgaengelighed" });
    }
    expect(await testDb().membership.count({ where: { userId: user.id } })).toBe(0);
  });

  it("on the way to a join link: no org of their own, straight to the link", async () => {
    const user = await makeUser();
    const s = await makeSession(user.id);
    expect(await startFor(user, s.id, "/deltag/abc123")).toEqual({ redirectTo: "/deltag/abc123" });
    expect(await testDb().membership.count({ where: { userId: user.id } })).toBe(0);
  });

  it("does not create a PERSONAL org for an invited user; sends them to the invitation", async () => {
    const [org, inviter] = await Promise.all([makeOrg(), makeUser()]);
    const email = `invited-${randomUUID()}@example.test`;
    const inv = await testDb().invitation.create({
      data: { id: randomUUID(), organizationId: org.id, email, role: "LEARNER", inviterId: inviter.id, expiresAt: new Date(Date.now() + 86400_000) },
    });
    const user = await makeUser(email);
    const s = await makeSession(user.id);
    expect(await startFor(user, s.id)).toEqual({ redirectTo: `/invitation/${inv.id}` });
    expect(await testDb().membership.count({ where: { userId: user.id } })).toBe(0);
  });

  it("ignores expired invitations (and still creates nothing unasked)", async () => {
    const [org, inviter] = await Promise.all([makeOrg(), makeUser()]);
    const email = `late-${randomUUID()}@example.test`;
    await testDb().invitation.create({
      data: { id: randomUUID(), organizationId: org.id, email, role: "LEARNER", inviterId: inviter.id, expiresAt: new Date(Date.now() - 1000) },
    });
    const user = await makeUser(email);
    const s = await makeSession(user.id);
    expect(await startFor(user, s.id)).toEqual({ redirectTo: "/kom-i-gang?trin=type" });
  });

  it("activates an existing membership instead of creating a PERSONAL org", async () => {
    const [org, user] = await Promise.all([makeOrg(), makeUser()]);
    await addMember(org.id, user.id, "LEARNER");
    const s = await makeSession(user.id);
    await startFor(user, s.id);
    expect((await testDb().session.findUniqueOrThrow({ where: { id: s.id } })).activeOrganizationId).toBe(org.id);
    expect(await testDb().organization.count({ where: { members: { some: { userId: user.id } }, type: "PERSONAL" } })).toBe(0);
  });

  it("a new session of an owner with an old private account opens the company, not the oldest org", async () => {
    const [personal, company, user] = await Promise.all([makeOrg("PERSONAL"), makeOrg("BUSINESS"), makeUser()]);
    await addMember(personal.id, user.id, "OWNER");
    await addMember(company.id, user.id, "OWNER");
    const s = await makeSession(user.id);
    await startFor(user, s.id);
    expect((await testDb().session.findUniqueOrThrow({ where: { id: s.id } })).activeOrganizationId).toBe(company.id);
  });
});

describe("account type on the user", () => {
  it("the first choice is kept; signing up again never re-types an account", async () => {
    const user = await makeUser();
    expect(await chooseAccountType(testDb(), user.id, "BUSINESS")).toBe("BUSINESS");
    expect(await chooseAccountType(testDb(), user.id, "PERSONAL")).toBe("BUSINESS");
    expect((await testDb().user.findUniqueOrThrow({ where: { id: user.id } })).signupAccountType).toBe("BUSINESS");
  });

  it("an existing member (e.g. an employee) is not given a type", async () => {
    const [org, user] = await Promise.all([makeOrg(), makeUser()]);
    await addMember(org.id, user.id, "LEARNER");
    await chooseAccountType(testDb(), user.id, "PERSONAL");
    expect((await testDb().user.findUniqueOrThrow({ where: { id: user.id } })).signupAccountType).toBeNull();
  });

  it("the type step: Privat creates exactly one PERSONAL org and stores the name; Virksomhed creates none", async () => {
    const p = await testDb().user.create({ data: { id: randomUUID(), name: "", email: `t-${randomUUID()}@example.test`, emailVerified: true } });
    const ps = await makeSession(p.id);
    const r = await startChosenAccount(testDb(), { user: { id: p.id, name: "" }, sessionId: ps.id, type: "PERSONAL", firstName: "Pia", lastName: "Privat" });
    expect(r.redirectTo).toBe("/kom-i-gang?trin=tilgaengelighed");
    const orgs = await orgsOf(p.id);
    expect(orgs.map((m) => m.organization.type)).toEqual(["PERSONAL"]);
    expect(orgs[0]?.organization.name).toBe("Pia Privat");
    expect(await testDb().user.findUniqueOrThrow({ where: { id: p.id } })).toMatchObject({ firstName: "Pia", lastName: "Privat", name: "Pia Privat", signupAccountType: "PERSONAL" });

    const b = await makeUser();
    const bs = await makeSession(b.id);
    expect((await startChosenAccount(testDb(), { user: b, sessionId: bs.id, type: "BUSINESS" })).redirectTo).toBe("/kom-i-gang?trin=tilgaengelighed");
    expect(await orgsOf(b.id)).toHaveLength(0);
  });
});

describe("PRIVAT_TILMELDING off (Marco 2026-12-16: only company accounts for now)", () => {
  it("Privat at sign-up is stored and started as Virksomhed: no PERSONAL org", async () => {
    const user = await makeUser();
    const session = await makeSession(user.id);
    expect(await chooseAccountType(testDb(), user.id, "PERSONAL", false)).toBe("BUSINESS");
    const r = await runStart(testDb(), { user, sessionId: session.id, activeOrganizationId: null, next: null, privateSignup: false });
    expect(r.redirectTo).toBe("/kom-i-gang?trin=tilgaengelighed");
    expect(await orgsOf(user.id)).toHaveLength(0);
    expect((await testDb().user.findUniqueOrThrow({ where: { id: user.id } })).signupAccountType).toBe("BUSINESS");
  });

  it("a Privat stored before the switch, without an organization, continues as a company", async () => {
    const user = await makeUser();
    const session = await makeSession(user.id);
    await testDb().user.update({ where: { id: user.id }, data: { signupAccountType: "PERSONAL" } });
    expect((await runStart(testDb(), { user, sessionId: session.id, activeOrganizationId: null, next: null, privateSignup: false })).redirectTo).toBe("/kom-i-gang?trin=tilgaengelighed");
    expect(await orgsOf(user.id)).toHaveLength(0);
    const r = await startChosenAccount(testDb(), { user, sessionId: session.id, type: "PERSONAL", privateSignup: false });
    expect(r.organizationId).toBeUndefined();
    expect(await orgsOf(user.id)).toHaveLength(0);
    expect((await testDb().user.findUniqueOrThrow({ where: { id: user.id } })).signupAccountType).toBe("BUSINESS");
  });

  it("an existing private account keeps working: it is opened as before", async () => {
    const [org, user] = await Promise.all([makeOrg("PERSONAL"), makeUser()]);
    await addMember(org.id, user.id, "OWNER");
    const session = await makeSession(user.id);
    const r = await runStart(testDb(), { user, sessionId: session.id, activeOrganizationId: null, next: null, privateSignup: false });
    expect(r).toEqual({ redirectTo: "/konto", organizationId: org.id });
  });
});

describe("resolvePostLogin", () => {
  const login = async (user: { id: string; email: string; name: string }, next: string | null = null) => {
    const s = await makeSession(user.id);
    return resolvePostLogin(testDb(), { user, sessionId: s.id, activeOrganizationId: null, next, placementToken: null });
  };

  it("an unfinished onboarding continues in the onboarding, a finished one opens the dashboard", async () => {
    const [org, user] = await Promise.all([makeOrg("PERSONAL"), makeUser()]);
    await addMember(org.id, user.id, "OWNER");
    expect((await login(user)).target).toBe("/kom-i-gang?trin=tilgaengelighed");
    await testDb().onboardingProfile.create({ data: { userId: user.id, organizationId: org.id, completedAt: new Date() } });
    expect((await login(user)).target).toBe("/hjem");
  });

  it("Log ind with an unknown email asks for the type; a business sign-up continues its onboarding next day", async () => {
    const fresh = await makeUser();
    expect((await login(fresh)).target).toBe("/kom-i-gang?trin=type");
    const boss = await makeUser();
    await chooseAccountType(testDb(), boss.id, "BUSINESS");
    expect((await login(boss)).target).toBe("/kom-i-gang?trin=tilgaengelighed");
    expect(await testDb().membership.count({ where: { userId: { in: [fresh.id, boss.id] } } })).toBe(0);
  });
});

describe("createBusinessOrg", () => {
  it("creates a BUSINESS org with the creator as OWNER, activates it and writes an audit row", async () => {
    const user = await makeUser();
    const s = await makeSession(user.id);
    const org = await createBusinessOrg(testDb(), { userId: user.id, sessionId: s.id, name: "Nordisk Test A/S" });
    expect(org).toMatchObject({ type: "BUSINESS", name: "Nordisk Test A/S", seatLimit: 5 });
    expect(await testDb().membership.findFirstOrThrow({ where: { organizationId: org.id } })).toMatchObject({ userId: user.id, role: "OWNER" });
    expect((await testDb().session.findUniqueOrThrow({ where: { id: s.id } })).activeOrganizationId).toBe(org.id);
    expect(await testDb().auditLog.count({ where: { action: "ORG_CREATED", organizationId: org.id } })).toBe(1);
    const big = await createBusinessOrg(testDb(), { userId: user.id, sessionId: s.id, name: "Stor Test A/S", seats: 20 });
    expect(big.seatLimit).toBe(20);
    const tiny = await createBusinessOrg(testDb(), { userId: user.id, sessionId: s.id, name: "Lille Test A/S", seats: 2 });
    expect(tiny.seatLimit).toBe(5);
  });

  it("rejects an empty name", async () => {
    const user = await makeUser();
    const s = await makeSession(user.id);
    await expect(createBusinessOrg(testDb(), { userId: user.id, sessionId: s.id, name: "  " })).rejects.toThrow();
  });
});

describe("ryd-dobbeltkonti (empty auto-created private accounts)", () => {
  it("finds and removes only an empty private account next to a company; keeps the company and moves the session", async () => {
    const { findDuplicatePersonalOrgs, removeDuplicatePersonalOrg } = await import("@/server/orgs/duplicates");
    const [dup, company, user] = await Promise.all([makeOrg("PERSONAL"), makeOrg("BUSINESS"), makeUser()]);
    await addMember(dup.id, user.id, "OWNER");
    await addMember(company.id, user.id, "LEARNER");
    const s = await makeSession(user.id, dup.id);

    // Kept: a private account with progress, and one whose user explicitly chose Privat.
    const [busy, company2, busyUser] = await Promise.all([makeOrg("PERSONAL"), makeOrg("BUSINESS"), makeUser()]);
    await addMember(busy.id, busyUser.id, "OWNER");
    await addMember(company2.id, busyUser.id, "OWNER");
    await testDb().kursusFremdrift.create({ data: { organizationId: busy.id, userId: busyUser.id, itemId: "claude:1-1" } });
    const [chosen, company3, chooser] = await Promise.all([makeOrg("PERSONAL"), makeOrg("BUSINESS"), makeUser()]);
    await addMember(chosen.id, chooser.id, "OWNER");
    await addMember(company3.id, chooser.id, "OWNER");
    await testDb().user.update({ where: { id: chooser.id }, data: { signupAccountType: "PERSONAL" } });

    const found = (await findDuplicatePersonalOrgs(testDb())).filter((d) => [user.id, busyUser.id, chooser.id].includes(d.userId));
    expect(found.map((d) => [d.userId, d.personalOrgId, d.businessOrgId])).toEqual([[user.id, dup.id, company.id]]);

    expect(await removeDuplicatePersonalOrg(testDb(), found[0]!)).toBe(true);
    expect(await testDb().organization.findUnique({ where: { id: dup.id } })).toBeNull();
    expect((await orgsOf(user.id)).map((m) => m.organizationId)).toEqual([company.id]);
    expect((await testDb().session.findUniqueOrThrow({ where: { id: s.id } })).activeOrganizationId).toBe(company.id);
    expect(await testDb().auditLog.count({ where: { action: "ORG_DUPLICATE_PERSONAL_REMOVED", targetId: dup.id } })).toBe(1);
    expect(await testDb().organization.count({ where: { id: { in: [busy.id, chosen.id] } } })).toBe(2);
  });
});
