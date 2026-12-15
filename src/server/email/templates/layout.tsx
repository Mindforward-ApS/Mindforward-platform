import { Body, Button, Container, Head, Heading, Html, Link, Preview, Section, Text } from "@react-email/components";
import type { CSSProperties, ReactNode } from "react";
import { defaultLocale, format, getMessages, type Locale } from "@/lib/i18n";
import { C, DARK_CSS, FONT } from "./email-tokens";

// Shared layout for SERVICE mails (Marco 2026-12-15: "flottere Resend-mail"). Calm transactional look: text wordmark,
// one white card on the cream page, everything inline-styled and table-based (React Email) so Gmail, Outlook and
// Apple Mail render it the same. Dark mode: Apple Mail / iOS follow the <style> media query below; Gmail and
// Outlook invert the light colours themselves, which works because no text sits on an image.

/** Every template that renders through this layout may receive the recipient's language. */
export interface WithLocale {
  locale?: Locale;
}

/** Footer facts. Read lazily from the environment so templates render in tests and scripts without serverEnv(). */
export function emailBrand() {
  const appUrl = (process.env.APP_URL || "https://app.mindforward.dk").replace(/\/$/, "");
  return {
    appUrl,
    helpUrl: `${appUrl}/hjaelp`,
    companyName: process.env.COMPANY_LEGAL_NAME || "Mindforward ApS",
    cvr: process.env.COMPANY_CVR || null,
    address: process.env.COMPANY_ADDRESS || null,
  };
}

// ── Building blocks (inline styles; the class names only carry the dark-mode overrides) ──

export function H1({ children }: { children: ReactNode }) {
  return (
    <Heading
      as="h1"
      className="mf-ink mf-h1"
      style={{
        margin: "0 0 12px",
        ...FONT.sans,
        fontSize: "24px",
        lineHeight: "32px",
        fontWeight: 600,
        letterSpacing: "-0.2px",
        color: C.ink,
      }}
    >
      {children}
    </Heading>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <Heading
      as="h2"
      className="mf-ink"
      style={{ margin: "28px 0 8px", ...FONT.sans, fontSize: "15px", lineHeight: "22px", fontWeight: 600, color: C.ink }}
    >
      {children}
    </Heading>
  );
}

export function P({ children, muted, style }: { children: ReactNode; muted?: boolean; style?: CSSProperties }) {
  return (
    <Text
      className={muted ? "mf-muted" : "mf-body"}
      style={{
        margin: "0 0 16px",
        ...FONT.sans,
        fontSize: muted ? "14px" : "16px",
        lineHeight: muted ? "22px" : "26px",
        color: muted ? C.muted : C.body,
        ...style,
      }}
    >
      {children}
    </Text>
  );
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Section style={{ margin: "8px 0 24px" }}>
      <Button
        href={href}
        className="mf-btn"
        style={{
          backgroundColor: C.button,
          color: C.buttonText,
          ...FONT.sans,
          fontSize: "15px",
          lineHeight: "20px",
          fontWeight: 600,
          textDecoration: "none",
          borderRadius: "8px",
          padding: "13px 22px",
          display: "inline-block",
        }}
      >
        {children}
      </Button>
    </Section>
  );
}

/** "If the button doesn't work" with the raw link, small and muted. */
export function LinkFallback({ href, label, locale }: { href: string; label?: string; locale?: Locale }) {
  return (
    <Text className="mf-muted" style={{ margin: "0 0 16px", ...FONT.sans, fontSize: "13px", lineHeight: "20px", color: C.muted }}>
      {label ?? getMessages(locale).email.layout.fallback}
      <br />
      <Link href={href} className="mf-muted" style={{ color: C.muted, textDecoration: "underline", wordBreak: "break-all" }}>
        {href}
      </Link>
    </Text>
  );
}

/** The 6-digit code: large, monospace, letter-spaced, in a light box. Plain text so a double-click copies it. */
export function CodeBox({ code }: { code: string }) {
  return (
    <Section style={{ margin: "8px 0 24px" }}>
      <Text
        className="mf-code"
        style={{
          margin: 0,
          padding: "18px 12px",
          backgroundColor: C.codeBg,
          border: `1px solid ${C.codeLine}`,
          borderRadius: "10px",
          textAlign: "center",
          ...FONT.mono,
          fontSize: "34px",
          lineHeight: "40px",
          fontWeight: 600,
          letterSpacing: "8px",
          color: C.ink,
        }}
      >
        {code}
      </Text>
    </Section>
  );
}

// ── Layout ──

export function EmailLayout({
  preview,
  children,
  locale = defaultLocale,
  ignoreNote = true,
}: {
  preview: string;
  children: ReactNode;
  locale?: Locale;
  /** Older templates end with "Har du ikke bedt om denne mail …"; the redesigned ones word their own note. */
  ignoreNote?: boolean;
}) {
  const t = getMessages(locale).email;
  const brand = emailBrand();
  const company = [brand.companyName, brand.cvr ? format(t.layout.cvr, { cvr: brand.cvr }) : null, brand.address]
    .filter(Boolean)
    .join(" · ");
  const footerText: CSSProperties = { margin: "0 0 6px", ...FONT.sans, fontSize: "12px", lineHeight: "18px", color: C.muted };
  return (
    <Html lang={locale} dir="ltr">
      <Head>
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <style>{DARK_CSS}</style>
      </Head>
      <Preview>{preview}</Preview>
      <Body className="mf-page" style={{ margin: 0, padding: 0, backgroundColor: C.page, ...FONT.sans, WebkitTextSizeAdjust: "100%" }}>
        {/* Body copies its background into an inner cell without the class, so the dark-mode page colour sits here. */}
        <Section className="mf-page" style={{ width: "100%", backgroundColor: C.page }}>
          <Container style={{ width: "100%", maxWidth: "560px", margin: "0 auto", padding: "40px 12px 32px" }}>
            <Section style={{ padding: "0 4px 20px" }}>
              <Text
                className="mf-ink"
                style={{
                  margin: 0,
                  ...FONT.sans,
                  fontSize: "19px",
                  lineHeight: "24px",
                  fontWeight: 700,
                  letterSpacing: "-0.3px",
                  color: C.ink,
                }}
              >
                Mindforward
              </Text>
            </Section>
            <Section
              className="mf-card"
              style={{ backgroundColor: C.card, border: `1px solid ${C.line}`, borderRadius: "12px", padding: "36px 36px 20px" }}
            >
              {children}
              {ignoreNote && <P muted>{t.ignoreNote}</P>}
            </Section>
            <Section style={{ padding: "20px 4px 0" }}>
              <Text className="mf-muted" style={footerText}>
                {t.layout.helpLead}{" "}
                <Link href={brand.helpUrl} className="mf-muted" style={{ color: C.muted, textDecoration: "underline" }}>
                  {t.layout.helpLink}
                </Link>
                .
              </Text>
              <Text className="mf-muted" style={footerText}>
                {company}
              </Text>
            </Section>
          </Container>
        </Section>
      </Body>
    </Html>
  );
}
