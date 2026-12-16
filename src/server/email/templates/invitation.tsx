import { format, getMessages, type Locale } from "@/lib/i18n";
import { C, FONT } from "./email-tokens";
import { EmailLayout, Gap, InkButton, Lead, Note, Row, SofiaAvatar, SoftBox, Table, Title, type WithLocale } from "./layout";

// Invitation to a company's team (SERVICE), design B2 16 Dec 2026: the inviter's initials next to Sofia, who invited
// you from which company, one dark button, a short "Hvad er Mindforward?" and what the company can and cannot see.

export interface InvitationVars extends WithLocale {
  url: string;
  organizationName: string;
  inviterName: string;
  /** When the invitation runs out (ISO date); the line is left out without it. */
  expiresAt?: string | null;
}

export function invitationSubject({ organizationName, inviterName, locale }: InvitationVars): string {
  return format(getMessages(locale).email.invitation.subject, { inviter: inviterName, organization: organizationName });
}

const firstName = (name: string) => name.trim().split(/\s+/)[0] || name;
const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("") || "?";

function formatDate(iso: string, locale: Locale): string | null {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "da-DK", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Copenhagen",
  }).format(d);
}

export function InvitationEmail({ url, organizationName, inviterName, expiresAt, locale }: InvitationVars) {
  const t = getMessages(locale).email.invitation;
  const team = format(/[sxz]$/i.test(organizationName.trim()) ? t.teamEndsInS : t.team, { organization: organizationName });
  const names = { inviter: inviterName, inviterFirst: firstName(inviterName), organization: organizationName, organizationTeam: team };
  const expires = expiresAt ? formatDate(expiresAt, locale ?? "da") : null;
  return (
    <EmailLayout preview={format(t.preview, names)} locale={locale} reason={format(t.reason, names)} bare>
      <Row align="center">
        <Table width="auto" align="center">
          <tr>
            <td
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "33px",
                backgroundColor: C.button,
                border: `3px solid ${C.card}`,
                textAlign: "center",
              }}
            >
              <p
                style={{
                  margin: 0,
                  ...FONT.sans,
                  fontSize: "19px",
                  lineHeight: "60px",
                  fontWeight: 700,
                  color: C.buttonText,
                  textAlign: "center",
                }}
              >
                {initials(inviterName)}
              </p>
            </td>
            <td>
              <SofiaAvatar size={60} style={{ border: `3px solid ${C.card}`, marginLeft: "-12px" }} />
            </td>
          </tr>
        </Table>
      </Row>
      <Gap h={20} />
      <Row align="center">
        <Title>{format(t.heading, names)}</Title>
      </Row>
      <Gap h={12} />
      <Row align="center">
        <Lead>{format(t.body, names)}</Lead>
      </Row>
      <Gap h={28} />
      <Row align="center">
        <InkButton href={url}>{t.button}</InkButton>
      </Row>
      {expires && (
        <>
          <Gap h={14} />
          <Row align="center">
            <Note>{format(t.expires, { date: expires })}</Note>
          </Row>
        </>
      )}
      <Gap h={32} />
      <Row>
        <SoftBox padding="20px 22px" radius={14}>
          <p className="mf-ink" style={{ margin: 0, ...FONT.sans, fontSize: "15px", lineHeight: "22px", fontWeight: 700, color: C.ink }}>
            {t.aboutTitle}
          </p>
          <div style={{ height: "6px", lineHeight: "6px", fontSize: 0 }}>&nbsp;</div>
          <p className="mf-body" style={{ margin: 0, ...FONT.sans, fontSize: "14px", lineHeight: "22px", color: C.body }}>
            {t.aboutBody}
          </p>
          <div style={{ height: "10px", lineHeight: "10px", fontSize: 0 }}>&nbsp;</div>
          <p className="mf-muted" style={{ margin: 0, ...FONT.sans, fontSize: "13px", lineHeight: "20px", color: C.muted }}>
            {format(t.privacy, names)}
          </p>
        </SoftBox>
      </Row>
      <Gap h={24} />
      <Row align="center">
        <Note size={13}>{t.notYou}</Note>
      </Row>
    </EmailLayout>
  );
}
