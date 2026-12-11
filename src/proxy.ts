import { NextResponse, type NextRequest } from "next/server";

// Preview only (PREVIEW_AUTO_LOGIN=1, never production): the root "/" opens the sign-in page, so the whole way in —
// Log ind or Opret konto, the onboarding and the dashboard — can be clicked through locally (Marco 2026-12-11).
// Same two locks as src/server/auth/preview-access.ts; in production this does nothing.
export function proxy(request: NextRequest) {
  if (process.env.PREVIEW_AUTO_LOGIN !== "1" || process.env.VERCEL_ENV === "production") return NextResponse.next();
  return NextResponse.redirect(new URL("/log-ind", request.url), 307);
}

export const config = { matcher: ["/"] };
