import { Img } from "@react-email/components";
import { format, getMessages } from "@/lib/i18n";
import { C, FONT } from "./email-tokens";
import { EmailLayout, emailAsset, Gap, InkButton, Lead, MAIL_IMG, Row, SofiaAvatar, Table, Title, type WithLocale } from "./layout";

// Welcome mail (SERVICE): sent once when the onboarding is finished (src/server/onboarding/welcome.ts). Design B2
// (Marco 2026-12-16): Sofia waving on top, the first lesson of module 1 of the learner's tool course as a card with the
// module's cover, one dark button, three light step cards and Sofia's sign-off. Never offers, prices or upgrades.

export interface WelcomeVars extends WithLocale {
  url: string; // the first lesson (absolute), or the course list when no tool is chosen
  firstName: string | null;
  toolName: string | null; // ChatGPT, Claude or Copilot; null when none was chosen
  moduleTitle: string | null; // module 1 of the tool course ("Forstå ChatGPT")
  lessonTitle: string | null;
  lessonMinutes: number | null;
  imageUrl: string | null; // absolute https URL of the module cover (JPG)
}

export function welcomeSubject({ firstName, locale }: WelcomeVars): string {
  const t = getMessages(locale).email.welcome;
  return firstName ? format(t.subject, { name: firstName }) : t.subjectNoName;
}

const text = (size: number, line: number) => ({ margin: 0, ...FONT.sans, fontSize: `${size}px`, lineHeight: `${line}px` });

function LessonCard({ label, title, meta, imageUrl }: { label: string; title: string; meta: string | null; imageUrl: string | null }) {
  return (
    <Table>
      <tr>
        <td className="mf-card" style={{ border: `1px solid ${C.line}`, borderRadius: "14px", padding: "12px", backgroundColor: C.card }}>
          <Table>
            <tr>
              {imageUrl && (
                <td width="140" valign="middle" className="mf-thumbcell" style={{ width: "140px" }}>
                  <Img
                    src={imageUrl}
                    width={128}
                    height={72}
                    alt=""
                    className="mf-thumb"
                    style={{ display: "block", width: "128px", height: "72px", borderRadius: "8px", border: `1px solid ${C.line}` }}
                  />
                </td>
              )}
              <td valign="middle" style={imageUrl ? undefined : { padding: "4px 6px" }}>
                <p
                  className="mf-muted"
                  style={{ ...text(12, 16), fontWeight: 600, letterSpacing: "0.6px", textTransform: "uppercase", color: C.muted }}
                >
                  {label}
                </p>
                <div style={{ height: "4px", lineHeight: "4px", fontSize: 0 }}>&nbsp;</div>
                <p className="mf-ink" style={{ ...text(17, 23), fontWeight: 600, color: C.ink }}>
                  {title}
                </p>
                {meta && (
                  <>
                    <div style={{ height: "4px", lineHeight: "4px", fontSize: 0 }}>&nbsp;</div>
                    <p className="mf-muted" style={{ ...text(13, 19), color: C.muted }}>
                      {meta}
                    </p>
                  </>
                )}
              </td>
            </tr>
          </Table>
        </td>
      </tr>
    </Table>
  );
}

function Step({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <Table>
      <tr>
        <td className="mf-soft" style={{ backgroundColor: C.soft, borderRadius: "12px", padding: "14px 16px" }}>
          <Table>
            <tr>
              <td width="44" valign="top" style={{ width: "44px" }}>
                <div
                  className="mf-card"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "16px",
                    backgroundColor: C.card,
                    border: `1px solid ${C.line}`,
                    textAlign: "center",
                    ...text(14, 30),
                    fontWeight: 700,
                    color: C.ink,
                    boxSizing: "border-box",
                  }}
                >
                  <span className="mf-ink">{n}</span>
                </div>
              </td>
              <td valign="top">
                <p className="mf-ink" style={{ ...text(15, 22), fontWeight: 600, color: C.ink }}>
                  {title}
                </p>
                <p className="mf-muted" style={{ ...text(14, 21), color: C.muted }}>
                  {body}
                </p>
              </td>
            </tr>
          </Table>
        </td>
      </tr>
    </Table>
  );
}

export function WelcomeEmail({ url, firstName, toolName, moduleTitle, lessonTitle, lessonMinutes, imageUrl, locale }: WelcomeVars) {
  const t = getMessages(locale).email.welcome;
  const hasLesson = Boolean(toolName && lessonTitle);
  const meta =
    hasLesson && lessonMinutes !== null ? format(t.lessonMeta, { module: moduleTitle ?? toolName ?? "", minutes: lessonMinutes }) : null;
  const steps = [
    { title: t.step1Title, body: t.step1 },
    { title: t.step2Title, body: t.step2 },
    { title: t.step3Title, body: t.step3 },
  ];
  const hero = (
    <Img
      src={emailAsset(MAIL_IMG.sofiaWave)}
      width={179}
      height={200}
      alt={t.heroAlt}
      style={{ display: "block", width: "179px", height: "200px", margin: "0 auto", border: 0 }}
    />
  );
  return (
    <EmailLayout preview={hasLesson ? t.preview : t.previewNoTool} locale={locale} reason={t.reason} top={hero} bare>
      <Row align="center">
        <Title>{firstName ? format(t.heading, { name: firstName }) : t.headingNoName}</Title>
      </Row>
      <Gap h={12} />
      <Row align="center">
        <Lead>{toolName ? format(t.introTool, { tool: toolName }) : t.intro}</Lead>
      </Row>
      <Gap h={28} />
      <Row>
        {hasLesson ? (
          <LessonCard label={t.lessonLabel} title={lessonTitle!} meta={meta} imageUrl={imageUrl} />
        ) : (
          <LessonCard label={t.chooseLabel} title={t.chooseTitle} meta={t.chooseMeta} imageUrl={null} />
        )}
      </Row>
      <Gap h={24} />
      <Row align="center">
        <InkButton href={url}>{hasLesson ? t.button : t.buttonNoTool}</InkButton>
      </Row>
      <Gap h={36} />
      <Row>
        <p className="mf-ink" style={{ ...text(16, 24), fontWeight: 700, color: C.ink }}>
          {t.nextHeading}
        </p>
      </Row>
      <Gap h={12} />
      {steps.map((s, i) => (
        <Row key={s.title} style={i < steps.length - 1 ? { paddingBottom: "8px" } : undefined}>
          <Step n={i + 1} title={s.title} body={s.body} />
        </Row>
      ))}
      <Gap h={32} />
      <Row className="mf-line" style={{ borderTop: `1px solid ${C.line}`, height: "1px", fontSize: 0, lineHeight: 0 }}>
        &nbsp;
      </Row>
      <Gap h={24} />
      <Row>
        <Table width="auto" align="center">
          <tr>
            <td style={{ paddingRight: "12px" }}>
              <SofiaAvatar size={44} />
            </td>
            <td>
              <p className="mf-body" style={{ ...text(14, 21), color: C.body }}>
                {hasLesson ? t.signoff : t.signoffNoTool}
              </p>
              <p className="mf-ink" style={{ ...text(13, 19), fontWeight: 600, color: C.ink }}>
                {t.signature}
              </p>
            </td>
          </tr>
        </Table>
      </Row>
    </EmailLayout>
  );
}
