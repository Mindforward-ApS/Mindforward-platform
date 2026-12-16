import { connection, NextResponse } from "next/server";
import { serverEnv } from "@/lib/env";
import { requireActiveMembership } from "@/server/auth/authz";
import { previewAccessAllowed } from "@/server/auth/preview-access";
import { db } from "@/server/db";
import { recordEvent } from "@/server/gamification/engine";
import { prismaStore } from "@/server/gamification/store";
import { isKursusSlug } from "@/server/kurser/catalog";

// Preview-only test switches for gamification v1 (404 unless PREVIEW_AUTO_LOGIN=1 outside production, like
// /api/dev/adgang). For the signed-in demo user only:
//   ?nulstil=1                → removes this user's XP, badges, events, mission check-ins, review questions and settings
//   ?forloeb=claude           → records "course completed" for a new course (shows the Superbruger: Claude full scene)
// (The review question went with the old Greb courses, Marco 2026-12-16; nothing here reads them.)
//   ?til=/path                → where to go afterwards (default /hjem)
export async function GET(request: Request) {
  await connection();
  if (!previewAccessAllowed(serverEnv())) return new Response(null, { status: 404 });
  const ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  const who = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const q = new URL(request.url).searchParams;
  const d = db();
  if (q.get("nulstil") === "1") {
    await d.$transaction([
      d.userBadge.deleteMany({ where: { userId: who.userId } }),
      d.badgeProgress.deleteMany({ where: { userId: who.userId } }),
      d.xpEntry.deleteMany({ where: { userId: who.userId } }),
      d.activityEvent.deleteMany({ where: { userId: who.userId } }),
      d.missionCheckIn.deleteMany({ where: { userId: who.userId } }),
      d.reviewPrompt.deleteMany({ where: { userId: who.userId } }),
      d.learnerPreference.deleteMany({ where: { userId: who.userId } }),
    ]);
  }
  const course = q.get("forloeb");
  if (course && isKursusSlug(course)) {
    await recordEvent(prismaStore(d), who, "COURSE_COMPLETED", { courseSlug: course, test: true }, `course:${course}`);
  }
  const til = q.get("til");
  const path = til && /^\/(?![\/\\])/.test(til) ? til : "/hjem";
  const res = NextResponse.redirect(new URL(path, request.url), 303);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
