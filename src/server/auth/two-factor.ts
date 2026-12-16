import "server-only";
import { BRAND } from "@/lib/i18n/da";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { generateSecret, generateURI, verify } from "otplib";
import type { PrismaClient } from "@/generated/prisma/client";
import { serverEnv } from "@/lib/env";
import { writeAudit } from "@/server/audit/log";
import { consumeRateLimit } from "@/server/security/rate-limit";
import { decryptSecret, encryptSecret } from "./secret-box";

// TOTP (authenticator app). Greb has no passwords, so Better Auth's twoFactor plugin (password-gated) is not used; the
// `two_factor` table and `session.twoFactorVerifiedAt` are. GREB_ADMIN step-up (verifySessionCode) and, since Marco
// 2026-12-16, every user from Indstillinger › Sikkerhed: with it on, a new login is "pending" until the code is given
// (src/server/auth/authz.ts treats a pending session as signed out; /log-ind/to-faktor asks for the code).

const ATTEMPTS = { window: 15 * 60, max: 5 };
const ISSUER = BRAND;

async function codeMatches(sealedSecret: string, code: string): Promise<boolean> {
  if (!/^\d{6}$/.test(code)) return false;
  const secret = decryptSecret(sealedSecret, serverEnv().BETTER_AUTH_SECRET);
  const result = await verify({ secret, token: code, epochTolerance: 30 });
  return result.valid;
}

async function underAttemptLimit(db: PrismaClient, userId: string): Promise<boolean> {
  return (await consumeRateLimit(db, `totp:${userId}`, ATTEMPTS)).allowed;
}

/** Creates (or replaces) a pending, not-yet-enabled TOTP secret. Returns the plain secret once, for the QR/manual entry. */
export async function startEnrollment(db: PrismaClient, user: { id: string; email: string }) {
  const secret = generateSecret();
  const sealed = encryptSecret(secret, serverEnv().BETTER_AUTH_SECRET);
  await db.$transaction([
    db.twoFactor.deleteMany({ where: { userId: user.id } }),
    db.twoFactor.create({ data: { id: randomUUID(), userId: user.id, secret: sealed, backupCodes: "[]" } }),
    db.user.update({ where: { id: user.id }, data: { twoFactorEnabled: false } }),
  ]);
  return { secret, otpauthUri: generateURI({ issuer: ISSUER, label: user.email, secret }) };
}

export async function confirmEnrollment(db: PrismaClient, args: { userId: string; sessionId: string; code: string }): Promise<boolean> {
  const row = await db.twoFactor.findFirst({ where: { userId: args.userId } });
  if (!row || !(await underAttemptLimit(db, args.userId)) || !(await codeMatches(row.secret, args.code))) return false;
  await db.$transaction(async (tx) => {
    await tx.user.update({ where: { id: args.userId }, data: { twoFactorEnabled: true } });
    await tx.session.update({ where: { id: args.sessionId }, data: { twoFactorVerifiedAt: new Date() } });
    await writeAudit(tx, { action: "TWO_FACTOR_ENROLLED", actorUserId: args.userId, targetType: "user", targetId: args.userId });
  });
  return true;
}

export async function verifySessionCode(db: PrismaClient, args: { userId: string; sessionId: string; code: string }): Promise<boolean> {
  const user = await db.user.findUnique({ where: { id: args.userId }, select: { platformRole: true, twoFactorEnabled: true } });
  if (user?.platformRole !== "GREB_ADMIN" || !user.twoFactorEnabled) return false;
  const row = await db.twoFactor.findFirst({ where: { userId: args.userId } });
  if (!row || !(await underAttemptLimit(db, args.userId)) || !(await codeMatches(row.secret, args.code))) return false;
  await db.session.update({ where: { id: args.sessionId }, data: { twoFactorVerifiedAt: new Date() } });
  return true;
}

// ── Every user (Indstillinger › Sikkerhed) ──────────────────────────────────────────────────────────────────────

const BACKUP_CODES = 10;
const hashBackup = (code: string) => createHash("sha256").update(code.replace(/[^a-z0-9]/gi, "").toLowerCase()).digest("hex");

/** Ten one-time codes like "k3fq-9x2m" for when the phone is gone. Only their hashes are stored. */
function newBackupCodes(): string[] {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  return Array.from({ length: BACKUP_CODES }, () => {
    const bytes = randomBytes(8);
    const chars = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
    return `${chars.slice(0, 4)}-${chars.slice(4)}`;
  });
}

function storedBackups(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** A correct code resets the wrong-code counter, so people are never locked out by their own right codes. */
async function clearAttempts(db: PrismaClient, userId: string): Promise<void> {
  await db.rateLimit.deleteMany({ where: { key: `totp:${userId}` } });
}

/** Turns 2FA on after the first correct code from the app; this session stays signed in. Returns the backup codes once. */
export async function enableTwoFactor(
  db: PrismaClient,
  args: { userId: string; sessionId: string; code: string },
): Promise<{ ok: true; backupCodes: string[] } | { ok: false }> {
  if (!(await confirmEnrollment(db, args))) return { ok: false };
  await clearAttempts(db, args.userId);
  const codes = newBackupCodes();
  await db.twoFactor.updateMany({ where: { userId: args.userId }, data: { backupCodes: JSON.stringify(codes.map(hashBackup)) } });
  return { ok: true, backupCodes: codes };
}

/** True when this session belongs to a user with 2FA on and the code has not been given in it yet. */
export async function twoFactorPending(db: PrismaClient, sessionId: string): Promise<boolean> {
  const s = await db.session.findUnique({ where: { id: sessionId }, select: { twoFactorVerifiedAt: true, user: { select: { twoFactorEnabled: true } } } });
  return Boolean(s?.user.twoFactorEnabled && !s.twoFactorVerifiedAt);
}

/** A 6-digit app code, or an unused backup code (used up on success). */
async function codeOrBackupMatches(db: PrismaClient, userId: string, code: string): Promise<boolean> {
  const row = await db.twoFactor.findFirst({ where: { userId } });
  if (!row || !(await underAttemptLimit(db, userId))) return false;
  const clean = code.trim();
  if (/^\d{6}$/.test(clean)) return codeMatches(row.secret, clean);
  const hashes = storedBackups(row.backupCodes);
  const hit = hashes.indexOf(hashBackup(clean));
  if (hit < 0) return false;
  // Conditional update: two parallel uses of the same backup code cannot both win.
  const used = await db.twoFactor.updateMany({ where: { id: row.id, backupCodes: row.backupCodes }, data: { backupCodes: JSON.stringify(hashes.filter((_, i) => i !== hit)) } });
  return used.count === 1;
}

/** Login step 2: the code unlocks this session. */
export async function verifyLoginTwoFactor(db: PrismaClient, args: { userId: string; sessionId: string; code: string }): Promise<boolean> {
  const user = await db.user.findUnique({ where: { id: args.userId }, select: { twoFactorEnabled: true } });
  if (!user?.twoFactorEnabled) return false;
  if (!(await codeOrBackupMatches(db, args.userId, args.code))) return false;
  await clearAttempts(db, args.userId);
  await db.session.update({ where: { id: args.sessionId }, data: { twoFactorVerifiedAt: new Date() } });
  return true;
}

/** Turns 2FA off; needs a current code (or a backup code) so a borrowed, signed-in laptop cannot do it. */
export async function disableTwoFactor(db: PrismaClient, args: { userId: string; code: string }): Promise<boolean> {
  const user = await db.user.findUnique({ where: { id: args.userId }, select: { twoFactorEnabled: true, platformRole: true } });
  // The owner console requires 2FA for GREB_ADMIN (docs/10 § 7); it cannot be turned off here.
  if (!user?.twoFactorEnabled || user.platformRole === "GREB_ADMIN") return false;
  if (!(await codeOrBackupMatches(db, args.userId, args.code))) return false;
  await db.$transaction(async (tx) => {
    await tx.twoFactor.deleteMany({ where: { userId: args.userId } });
    await tx.user.update({ where: { id: args.userId }, data: { twoFactorEnabled: false } });
    await writeAudit(tx, { action: "TWO_FACTOR_DISABLED", actorUserId: args.userId, targetType: "user", targetId: args.userId });
  });
  return true;
}
