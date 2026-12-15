"use server";

import { cookies } from "next/headers";
import { z } from "zod";
import { LOCALES } from "@/lib/i18n";
import { LOCALE_COOKIE } from "@/lib/i18n/locale";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";

const input = z.enum(LOCALES);

/** The language switch in the profile menu: a cookie for every page, and User.locale when signed in. */
export async function setLocaleAction(raw: unknown): Promise<{ ok: boolean }> {
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false };
  const locale = parsed.data;
  (await cookies()).set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  const ctx = await getAuthContext().catch(() => null);
  if (ctx) await db().user.update({ where: { id: ctx.user.id }, data: { locale } });
  return { ok: true };
}
