import "server-only";
import { serverEnv } from "@/lib/env";

export type SsoProvider = "google" | "microsoft";

/** The sign-in providers that are set up (client id + secret), in button order. Buttons for anything else are hidden
 *  (Marco 2026-12-16): a button that ends in "Provider not found" must never be shown. */
export function configuredSsoProviders(): SsoProvider[] {
  const env = serverEnv();
  return [
    ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET ? (["google"] as const) : []),
    ...(env.MICROSOFT_CLIENT_ID && env.MICROSOFT_CLIENT_SECRET ? (["microsoft"] as const) : []),
  ];
}
