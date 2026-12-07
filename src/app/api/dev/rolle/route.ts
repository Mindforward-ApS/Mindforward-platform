import { connection, NextResponse } from "next/server";
import { serverEnv } from "@/lib/env";
import { requireUser } from "@/server/auth/authz";
import { previewAccessAllowed } from "@/server/auth/preview-access";
import { setPreviewRole } from "@/server/auth/preview-role";
import { db } from "@/server/db";

// Preview-only role switch for the demo user: /api/dev/rolle?til=admin|medarbejder. 404 unless PREVIEW_AUTO_LOGIN=1
// outside production (same locks as /api/dev/adgang).
export async function GET(request: Request) {
  await connection();
  if (!previewAccessAllowed(serverEnv())) return new Response(null, { status: 404 });
  const ctx = await requireUser();
  const url = new URL(request.url);
  const role = url.searchParams.get("til") === "admin" ? "admin" : "medarbejder";
  await setPreviewRole(db(), ctx.user.id, ctx.session.id, role);
  const res = NextResponse.redirect(new URL(role === "admin" ? "/virksomhed" : "/hjem", url.origin), 303);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
