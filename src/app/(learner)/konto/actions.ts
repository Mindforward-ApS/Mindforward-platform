"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireActiveMembership, requireMembership, requireUser } from "@/server/auth/authz";
import { getAuth } from "@/server/auth/better-auth";
import { db } from "@/server/db";
import { setActiveOrganization } from "@/server/orgs/service";
import { setOrgDefaultTrack, switchOwnTrack } from "@/server/platform/tracks";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { assertBusinessOrg } from "@/server/admin/context";
import QRCode from "qrcode";
import { validatePhoto, type PhotoError } from "@/server/account/photo";
import { disableTwoFactor, enableTwoFactor, startEnrollment } from "@/server/auth/two-factor";

export async function switchOrganization(formData: FormData) {
  const organizationId = z.string().min(1).parse(formData.get("organizationId"));
  const ctx = await requireMembership(organizationId, ["OWNER", "ADMIN", "LEARNER"]);
  await setActiveOrganization(db(), ctx.session.id, organizationId);
  redirect("/konto");
}

export async function signOut() {
  await requireUser();
  await getAuth().api.signOut({ headers: await headers() });
  // The app's own sign-in page, in every environment (FEJLLISTE 73: "/" sent people on to mindforward.dk, also locally).
  redirect("/log-ind");
}

// Indstillinger › Konto: the learner changes their own display name.
export async function updateName(formData: FormData) {
  const ctx = await requireUser();
  const name = z.string().trim().min(1).max(80).parse(formData.get("name"));
  await db().user.update({ where: { id: ctx.user.id }, data: { name } });
  revalidatePath("/konto");
}

// Indstillinger › Læringspræferencer: "Skift retning" — the learner picks their own AI tool (track).
export async function chooseTrack(formData: FormData) {
  const ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  const key = z.enum(["CHATGPT", "COPILOT", "CLAUDE", "GEMINI"]).parse(formData.get("track"));
  await switchOwnTrack(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }, key);
  revalidatePath("/", "layout");
}

// Indstillinger › Dit forløb (company admins): the tool new members start with if they have not chosen one themselves.
export async function chooseOrgDefaultTrack(formData: FormData) {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  await assertBusinessOrg(ctx.membership.organizationId);
  const raw = formData.get("track");
  const key = raw === "" || raw === null ? null : z.enum(["CHATGPT", "COPILOT", "CLAUDE"]).parse(raw);
  await setOrgDefaultTrack(db(), { organizationId: ctx.membership.organizationId, actorUserId: ctx.user.id }, key);
  revalidatePath("/konto");
}

// Indstillinger › Konto › Profilbillede (Marco 2026-12-16: "Billedet bliver ikke gemt"): the browser sends a small,
// already shrunk picture; it is stored on the user and shown everywhere (top bar, settings) after a refresh.
export async function saveProfilePhoto(dataUrl: string): Promise<{ ok: true } | { ok: false; error: PhotoError }> {
  const ctx = await requireUser();
  const photo = validatePhoto(dataUrl);
  if (!photo.ok) return photo;
  await db().user.update({ where: { id: ctx.user.id }, data: { image: photo.value } });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function removeProfilePhoto(): Promise<{ ok: true }> {
  const ctx = await requireUser();
  await db().user.update({ where: { id: ctx.user.id }, data: { image: null } });
  revalidatePath("/", "layout");
  return { ok: true };
}

// Indstillinger › Konto › Sikkerhed: two-factor login with an authenticator app (TOTP), for every user.
const codeInput = z.string().trim().min(6).max(20);

/** Step 1: a new secret; the QR code and the key to type by hand are shown once. Not on until a code is confirmed. */
export async function startTwoFactorSetup(): Promise<{ qr: string; secret: string }> {
  const ctx = await requireUser();
  const { secret, otpauthUri } = await startEnrollment(db(), { id: ctx.user.id, email: ctx.user.email });
  return { qr: await QRCode.toDataURL(otpauthUri, { margin: 1, width: 192 }), secret };
}

/** Step 2: the first code from the app turns it on; the backup codes are returned once. */
export async function confirmTwoFactorSetup(code: string): Promise<{ ok: true; backupCodes: string[] } | { ok: false }> {
  const ctx = await requireUser();
  const parsed = codeInput.safeParse(code);
  if (!parsed.success) return { ok: false };
  const res = await enableTwoFactor(db(), { userId: ctx.user.id, sessionId: ctx.session.id, code: parsed.data });
  if (res.ok) revalidatePath("/konto");
  return res;
}

export async function turnOffTwoFactor(code: string): Promise<{ ok: boolean }> {
  const ctx = await requireUser();
  const parsed = codeInput.safeParse(code);
  if (!parsed.success) return { ok: false };
  const ok = await disableTwoFactor(db(), { userId: ctx.user.id, code: parsed.data });
  if (ok) revalidatePath("/konto");
  return { ok };
}
