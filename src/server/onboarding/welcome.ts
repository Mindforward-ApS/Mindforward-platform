import "server-only";
import type { EmailMessage, PrismaClient } from "@/generated/prisma/client";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import { sendServiceEmail, type EmailTransport, type SendOptions } from "@/server/email/send";
import { emailAsset, MAIL_IMG } from "@/server/email/templates/layout";
import { kursus, lessonKey, TOOL_NAME, type Tool } from "@/server/kurser/catalog";
import { learnerRetning } from "@/server/kurser/retning";

// Welcome mail (SERVICE, Marco 2026-12-15: "velkomstmail når de opretter sig"). Sent when the onboarding is finished
// ("Gå til dashboardet"). Exactly once per person, ever: the idempotency key is the user id, and EmailMessage has a
// unique idempotencyKey, so a second onboarding (another organization, a double click, a retry) never sends again.

export const welcomeKey = (userId: string) => `welcome:${userId}`;

export interface FirstLesson {
  tool: Tool;
  moduleTitle: string;
  title: string;
  minutes: number;
  /** /forloeb/<tool>/1-1 */
  path: string;
}

/**
 * The welcome mail's lesson (Marco 2026-12-16): the FIRST lesson of module 1 (the introduction) of the chosen tool's
 * course, in the learner's language. Never Forstå AI and never another module. Without a tool there is no lesson: the
 * mail shows a generic card that opens /forloeb.
 */
export function firstLessonFor(tool: Tool | null, locale: Locale): FirstLesson | null {
  if (!tool) return null;
  const course = kursus(tool, locale);
  const module1 = course?.modules.find((m) => m.nr === 1) ?? course?.modules[0];
  const lesson = module1?.lessons[0];
  if (!course || !module1 || !lesson) return null;
  return {
    tool,
    moduleTitle: module1.title,
    title: lesson.title,
    minutes: lesson.minutes,
    path: `/forloeb/${course.slug}/${lessonKey(lesson)}`,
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
    db.onboardingProfile.findUnique({ where: { organizationId_userId: owner }, select: { completedAt: true } }),
  ]);
  if (!user || !profile?.completedAt) return null;

  const locale = opts.locale ?? (isLocale(user.locale) ? user.locale : defaultLocale);
  // The same tool resolution as the rest of the app (onboarding, enrollments, the company's default).
  const { tool } = await learnerRetning(db, owner);
  const lesson = firstLessonFor(tool, locale);
  const appUrl = opts.appUrl.replace(/\/$/, "");
  const firstName = user.firstName?.trim() || user.name.trim().split(/\s+/)[0] || null;

  return sendServiceEmail(
    db,
    {
      template: "welcome",
      to: user.email,
      vars: {
        url: `${appUrl}${lesson?.path ?? "/forloeb"}`,
        firstName,
        toolName: tool ? TOOL_NAME[tool] : null,
        moduleTitle: lesson?.moduleTitle ?? null,
        lessonTitle: lesson?.title ?? null,
        lessonMinutes: lesson?.minutes ?? null,
        imageUrl: lesson ? emailAsset(MAIL_IMG.moduleCover(lesson.tool)) : null,
      },
      idempotencyKey: welcomeKey(owner.userId),
      userId: owner.userId,
      organizationId: owner.organizationId,
      locale,
    },
    { transport: opts.transport, allowlist: opts.allowlist, enforceAllowlist: opts.enforceAllowlist },
  );
}
