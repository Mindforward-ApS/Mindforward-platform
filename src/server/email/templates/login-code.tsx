import { format, getMessages } from "@/lib/i18n";
import { C, FONT } from "./email-tokens";
import { EmailLayout, Gap, Lead, Note, Row, SofiaAvatar, SoftBox, Title, type WithLocale } from "./layout";

// Sign-in / sign-up code (Better Auth emailOTP). Replaced the magic-link mail on 11 Nov 2026; design B2 16 Dec 2026:
// Sofia's avatar, "Her er din kode", the digits centred in light boxes (3 + 3), and a calm "Var det ikke dig?" box.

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

/** One digit tile. The middle gap splits the code 3 + 3 so it is easy to read and type. */
function Digits({ code }: { code: string }) {
  const digits = code.split("");
  const half = Math.ceil(digits.length / 2);
  return (
    <table role="presentation" cellPadding={0} cellSpacing={0} border={0} align="center" data-skip-in-text="true" aria-label={code}>
      <tbody>
        <tr>
          {digits.map((d, i) => (
            <td key={i} style={{ padding: `0 ${i === half - 1 ? 10 : 3}px 0 ${i === half ? 10 : 3}px` }}>
              <div
                className="mf-soft mf-tile"
                style={{
                  width: "48px",
                  height: "58px",
                  borderRadius: "12px",
                  backgroundColor: C.soft,
                  border: `1px solid ${C.line}`,
                  ...FONT.mono,
                  fontSize: "28px",
                  lineHeight: "58px",
                  fontWeight: 600,
                  color: C.ink,
                  textAlign: "center",
                }}
              >
                <span className="mf-ink">{d}</span>
              </div>
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}

export function LoginCodeEmail({ code, expiresMin, locale }: LoginCodeVars) {
  const t = getMessages(locale).email.loginCode;
  return (
    <EmailLayout preview={format(t.preview, { minutes: expiresMin })} locale={locale} reason={t.reason} bare>
      <Row align="center">
        <SofiaAvatar size={64} style={{ margin: "0 auto" }} />
      </Row>
      <Gap h={20} />
      <Row align="center">
        <Title>{t.heading}</Title>
      </Row>
      <Gap h={10} />
      <Row align="center">
        <Lead>{t.body}</Lead>
      </Row>
      <Gap h={28} />
      <Row align="center">
        <Digits code={code} />
        {/* The plain-text part gets the code in one piece (the boxes are skipped there). */}
        <div style={{ display: "none", maxHeight: 0, overflow: "hidden", fontSize: 0, lineHeight: 0 }}>{code}</div>
      </Row>
      <Gap h={20} />
      <Row align="center">
        <Note>{format(t.expires, { minutes: expiresMin })}</Note>
      </Row>
      <Gap h={28} />
      <Row>
        <SoftBox>
          <p className="mf-ink" style={{ margin: 0, ...FONT.sans, fontSize: "14px", lineHeight: "21px", fontWeight: 600, color: C.ink }}>
            {t.notYouTitle}
          </p>
          <p className="mf-muted" style={{ margin: 0, ...FONT.sans, fontSize: "14px", lineHeight: "21px", color: C.muted }}>
            {t.notYou}
          </p>
        </SoftBox>
      </Row>
    </EmailLayout>
  );
}
