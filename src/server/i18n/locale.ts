import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { getMessages, isLocale, LOCALE_COOKIE, defaultLocale, type Locale, type Messages } from "@/lib/i18n";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";

/**
 * The language of this request, once per request. The mf-locale cookie (set by the switch in the profile menu) wins;
 * without it, a signed-in learner gets the saved User.locale (so the choice follows them to a new device); otherwise
 * Danish. Outside a request (jobs, scripts) it is Danish.
 */
export const getLocale = cache(async (): Promise<Locale> => {
  try {
    const value = (await cookies()).get(LOCALE_COOKIE)?.value;
    if (isLocale(value)) return value;
  } catch {
    return defaultLocale; // no request scope
  }
  const ctx = await getAuthContext().catch(() => null);
  if (!ctx) return defaultLocale;
  const row = await db().user.findUnique({ where: { id: ctx.user.id }, select: { locale: true } }).catch(() => null);
  return isLocale(row?.locale) ? row.locale : defaultLocale;
});

/** The dictionary in the request's language. Server components, server actions and route handlers. */
export async function getT(): Promise<Messages> {
  return getMessages(await getLocale());
}
