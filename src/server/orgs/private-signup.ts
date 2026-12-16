import "server-only";
import { serverEnv } from "@/lib/env";

/**
 * The one switch for private accounts at sign-up (PRIVAT_TILMELDING, default off; Marco 2026-12-16: "Vi skal kun have
 * erhverv indtil videre"). Off: /opret and the type step offer only a company account, a Privat choice becomes
 * Virksomhed on the server, no new PERSONAL organization is created and the private membership step is skipped.
 * Existing private accounts keep working. The rules themselves are pure, in ./start.ts.
 */
export function privateSignupEnabled(): boolean {
  return serverEnv().PRIVAT_TILMELDING;
}
