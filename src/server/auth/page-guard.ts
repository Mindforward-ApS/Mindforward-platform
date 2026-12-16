import "server-only";
import { redirect } from "next/navigation";
import { AuthzError } from "./authz-core";

/** For pages: turn authorization failures into redirects instead of error pages. */
export async function guardPage<T>(check: () => Promise<T>, loginReturnTo?: string): Promise<T> {
  try {
    return await check();
  } catch (err) {
    if (!(err instanceof AuthzError)) throw err;
    switch (err.code) {
      case "UNAUTHENTICATED":
        redirect(loginReturnTo ? `/log-ind?next=${encodeURIComponent(loginReturnTo)}` : "/log-ind");
      // The owner console with two-factor lives in Mindforward Command, not in the platform (Marco 2026-12-11).
      case "TWO_FACTOR_SETUP_REQUIRED":
      case "TWO_FACTOR_REQUIRED":
      case "FORBIDDEN":
        // Signed in without an organization yet (a business sign-up before "Om jeres virksomhed", or nothing chosen):
        // /start sends them on in the onboarding instead of an access error (Marco 2026-12-16).
        if (err.detail === "NO_ACTIVE_ORG") redirect("/start");
        redirect("/konto?fejl=adgang");
    }
  }
}
