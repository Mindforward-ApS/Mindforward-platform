import { NextResponse, type NextRequest } from "next/server";

// Preview only (Marco 2026-12-01: "fjern /log-ind og /opret så man ikke møder det"): on a preview with
// PREVIEW_AUTO_LOGIN=1, the sign-in and sign-up pages send you straight in as the demo user (/api/dev/adgang).
// Same two locks as src/server/auth/preview-access.ts; in production this does nothing and the real pages show.
// The root "/" too (Marco 2026-12-07: "localhost:4410 linker til min hjemmeside"): locally you land on the dashboard.
export function proxy(request: NextRequest) {
  if (process.env.PREVIEW_AUTO_LOGIN !== "1" || process.env.VERCEL_ENV === "production") return NextResponse.next();
  // "?vis=1" shows the real page anyway, so the sign-in and sign-up design can be reviewed locally.
  if (request.nextUrl.searchParams.get("vis") === "1") return NextResponse.next();
  // Locally you start on the sign-up page of the onboarding prototype (Marco 2026-12-11, localhost:4420): sign in,
  // go through the onboarding (Log ind is linked from there), and its last button brings you back here to the dashboard.
  if (request.nextUrl.pathname === "/" || request.nextUrl.pathname === "/log-ind") return NextResponse.redirect("http://localhost:4420/", 307);
  const next = request.nextUrl.searchParams.get("next");
  const til = next && /^\/(?![\/\\])/.test(next) ? next : "/hjem";
  const url = new URL("/api/dev/adgang", request.url);
  url.searchParams.set("til", til);
  return NextResponse.redirect(url, 307);
}

export const config = { matcher: ["/", "/log-ind", "/opret"] };
