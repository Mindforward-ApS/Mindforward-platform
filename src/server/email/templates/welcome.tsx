import { Section, Text } from "@react-email/components";
import { format, getMessages } from "@/lib/i18n";
import { C, FONT } from "./email-tokens";
import { EmailLayout, H1, H2, LinkFallback, P, PrimaryButton, type WithLocale } from "./layout";

// Welcome mail (SERVICE, Marco 2026-12-15): sent once when the onboarding is finished (src/server/onboarding/welcome.ts).
// What happens now, the first lesson and one button. Never offers, prices or upgrades (docs/09 § 1).

export interface WelcomeVars extends WithLocale {
  url: string; // the first lesson (absolute)
  firstName: string | null;
  toolName: string | null; // ChatGPT, Claude or Copilot from the onboarding; null when none was chosen
  courseName: string;
  lessonTitle: string | null;
  lessonMinutes: number | null;
}

export function welcomeSubject({ firstName, locale }: WelcomeVars): string {
  const t = getMessages(locale).email.welcome;
  return firstName ? format(t.subject, { name: firstName }) : t.subjectNoName;
}

export function WelcomeEmail({ url, firstName, toolName, courseName, lessonTitle, lessonMinutes, locale }: WelcomeVars) {
  const t = getMessages(locale).email.welcome;
  const steps = [t.stepLesson, t.stepTime, t.stepSofia];
  return (
    <EmailLayout preview={t.preview} locale={locale} ignoreNote={false}>
      <H1>{firstName ? format(t.heading, { name: firstName }) : t.headingNoName}</H1>
      <P>{toolName ? format(t.introTool, { tool: toolName }) : t.intro}</P>
      {lessonTitle && (
        <Section className="mf-box" style={{ margin: "4px 0 20px", padding: "16px 18px", backgroundColor: C.codeBg, border: `1px solid ${C.codeLine}`, borderRadius: "10px" }}>
          <Text className="mf-muted" style={{ margin: "0 0 4px", ...FONT.sans, fontSize: "12px", lineHeight: "16px", fontWeight: 600, letterSpacing: "0.4px", textTransform: "uppercase", color: C.muted }}>
            {t.lessonLabel}
          </Text>
          <Text className="mf-ink" style={{ margin: "0 0 4px", ...FONT.sans, fontSize: "17px", lineHeight: "24px", fontWeight: 600, color: C.ink }}>
            {lessonTitle}
          </Text>
          {lessonMinutes !== null && (
            <Text className="mf-muted" style={{ margin: 0, ...FONT.sans, fontSize: "14px", lineHeight: "20px", color: C.muted }}>
              {format(t.lessonMeta, { course: courseName, minutes: lessonMinutes })}
            </Text>
          )}
        </Section>
      )}
      <PrimaryButton href={url}>{t.button}</PrimaryButton>
      <H2>{t.nextHeading}</H2>
      {steps.map((step, i) => (
        <P key={step} style={{ margin: "0 0 10px" }}>
          {`${i + 1}. ${step}`}
        </P>
      ))}
      <Section style={{ height: "12px" }} />
      <LinkFallback href={url} locale={locale} />
    </EmailLayout>
  );
}
