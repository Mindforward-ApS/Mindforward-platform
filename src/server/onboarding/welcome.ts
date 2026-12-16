import "server-only";
import type { EmailMessage, PrismaClient } from "@/generated/prisma/client";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import { sendServiceEmail, type EmailTransport, type SendOptions } from "@/server/email/send";
import { kursus, lessonKey, lessonReady, TOOL_NAME, type Tool } from "@/server/kurser/catalog";
import { slugOfTrack } from "./service";

// Welcome mail (SERVICE, Marco 2026-12-15: "velkomstmail når de opretter sig"). Sent when the onboarding is finished
// ("Gå til dashboardet"). Exactly once per person, ever: the idempotency key is the user id, and EmailMessage has a
// unique idempotencyKey, so a second onboarding (another organization, a double click, a retry) never sends again.

export const welcomeKey = (userId: string) => `welcome:${userId}`;

export interface FirstLesson {
  courseSlug: string;
  courseName: string;
  title: string | null;
  minutes: number | null;
  path: string;
}

/** The first ready lesson of the chosen tool's course; without a tool, the first lesson of "Forstå AI". */
export function firstLessonFor(tool: Tool | null, locale: Locale): FirstLesson | null {
  const course = kursus(tool ?? "forstaa-ai", locale);
  if (!course) return null;
  const lesson = course.modules.flatMap((m) => m.lessons).find((l) => lessonReady(course.slug, l));
  return {
    courseSlug: course.slug,
    courseName: course.tool ? TOOL_NAME[course.tool] : course.title,
    title: lesson?.title ?? null,
    minutes: lesson?.minutes ?? null,
    path: lesson ? `/forloeb/${course.slug}/${lessonKey(lesson)}` : `/forloeb/${course.slug}`,
  };
}

export async function sendWelcomeEmail(
  db: PrismaClient,
  owner: { userId: string; organizationId: string },
  opts: { appUrl: string; locale?: Locale; transport?: EmailTransport } & Pick<SendOptions, "allowlist" | "enforceAllowlist">,
): Promise<EmailMessage | null> {
  // Cheap early exit: already handed to the transport once.
  const sent = await db.emailMessage.findUnique({ where: { idempotencyKey: welcomeKey(owner.userId) }, select: { status: true } });
  if (sent && sent.status !== "FAILED" && sent.status !== "QUEUED") return null;

  const [user, profile] = await Promise.all([
    db.user.findUnique({ where: { id: owner.userId }, select: { email: true, firstName: true, name: true, locale: true } }),
    db.onboardingProfile.findUnique({ where: { organizationId_userId: owner }, select: { completedAt: true, track: { select: { key: true } } } }),
  ]);
  if (!user || !profile?.completedAt) return null;

  const locale = opts.locale ?? (isLocale(user.locale) ? user.locale : defaultLocale);
  const tool = profile.track ? slugOfTrack(profile.track.key) : null;
  const lesson = firstLessonFor(tool, locale);
  const appUrl = opts.appUrl.replace(/\/$/, "");
  const firstName = user.firstName?.trim() || user.name.trim().split(/\s+/)[0] || null;

  return sendServiceEmail(
    db,
    {
      template: "welcome",
      to: user.email,
      vars: {
        url: `${appUrl}${lesson?.path ?? "/hjem"}`,
        firstName,
        toolName: tool ? TOOL_NAME[tool] : null,
        courseName: lesson?.courseName ?? "Mindforward",
        lessonTitle: lesson?.title ?? null,
        lessonMinutes: lesson?.minutes ?? null,
      },
      idempotencyKey: welcomeKey(owner.userId),
      userId: owner.userId,
      organizationId: owner.organizationId,
      locale,
    },
    { transport: opts.transport, allowlist: opts.allowlist, enforceAllowlist: opts.enforceAllowlist },
  );
}
