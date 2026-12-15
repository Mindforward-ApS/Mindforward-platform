import { format, getMessages } from "@/lib/i18n";
import { CodeBox, EmailLayout, H1, P, type WithLocale } from "./layout";

// Sign-in / sign-up code (Better Auth emailOTP). Replaced the magic-link mail on 11 Nov 2026; redesigned 15 Dec 2026.

export interface LoginCodeVars extends WithLocale {
  code: string;
  expiresMin: number;
}

/** Sent subject: the code is in it, so it shows in the inbox preview ("Din kode til Mindforward: 123456"). */
export function loginCodeSubject({ code, locale }: LoginCodeVars): string {
  return format(getMessages(locale).email.loginCode.subject, { code });
}

/** Stored on EmailMessage instead: codes are only ever stored hashed, so the saved subject has no code. */
export function loginCodeStoredSubject({ locale }: LoginCodeVars): string {
  return getMessages(locale).email.loginCode.storedSubject;
}

export function LoginCodeEmail({ code, expiresMin, locale }: LoginCodeVars) {
  const t = getMessages(locale).email.loginCode;
  return (
    <EmailLayout preview={format(t.preview, { minutes: expiresMin })} locale={locale} ignoreNote={false}>
      <H1>{t.heading}</H1>
      <P>{t.body}</P>
      <CodeBox code={code} />
      <P>{format(t.expires, { minutes: expiresMin })}</P>
      <P muted>{t.notYou}</P>
    </EmailLayout>
  );
}
