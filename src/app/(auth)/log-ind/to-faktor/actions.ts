"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { safeNextPath } from "@/lib/safe-next";
import { getPendingTwoFactor } from "@/server/auth/authz";
import { getAuth } from "@/server/auth/better-auth";
import { verifyLoginTwoFactor } from "@/server/auth/two-factor";
import { db } from "@/server/db";
import { getT } from "@/server/i18n/locale";

// Login step 2 for people with two-factor on (Marco 2026-12-16). Allowlisted in tests/unit/authz-scan.test.ts: the
// caller is authenticated by the session from the email code (getPendingTwoFactor), which counts as signed out
// everywhere else until the authenticator code is given. Wrong codes are rate-limited per user (5 per 15 min).

export async function verifyTwoFactorLogin(_prev: { error?: string } | null, formData: FormData): Promise<{ error?: string }> {
  const pending = await getPendingTwoFactor();
  if (!pending) redirect("/log-ind");
  const code = z.string().trim().min(6).max(20).safeParse(formData.get("code"));
  const ok = code.success && (await verifyLoginTwoFactor(db(), { userId: pending.userId, sessionId: pending.sessionId, code: code.data }));
  if (!ok) return { error: (await getT()).auth.twoFactorWrong };
  redirect(safeNextPath(String(formData.get("next") ?? "")) ?? "/start");
}

export async function cancelTwoFactorLogin() {
  if (await getPendingTwoFactor()) await getAuth().api.signOut({ headers: await headers() });
  redirect("/log-ind");
}
