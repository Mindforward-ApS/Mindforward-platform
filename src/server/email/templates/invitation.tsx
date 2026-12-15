import { format, getMessages } from "@/lib/i18n";
import { EmailLayout, H1, LinkFallback, P, PrimaryButton, type WithLocale } from "./layout";

export interface InvitationVars extends WithLocale {
  url: string;
  organizationName: string;
  inviterName: string;
}

export function invitationSubject({ organizationName, inviterName, locale }: InvitationVars): string {
  return format(getMessages(locale).email.invitation.subject, { inviter: inviterName, organization: organizationName });
}

export function InvitationEmail({ url, organizationName, inviterName, locale }: InvitationVars) {
  const t = getMessages(locale).email.invitation;
  const names = { inviter: inviterName, organization: organizationName };
  return (
    <EmailLayout preview={format(t.preview, names)} locale={locale} ignoreNote={false}>
      <H1>{format(t.heading, names)}</H1>
      <P>{format(t.body, names)}</P>
      <PrimaryButton href={url}>{t.button}</PrimaryButton>
      <LinkFallback href={url} label={t.fallback} />
      <P muted>{t.notYou}</P>
    </EmailLayout>
  );
}
