import { Body, Button, Head, Heading, Html, Img, Link, Preview, Section, Text } from "@react-email/components";
import type { CSSProperties, ReactNode } from "react";
import { defaultLocale, format, getMessages, type Locale } from "@/lib/i18n";
import { C, DARK_CSS, FONT, LEGACY_CSS } from "./email-tokens";

// Shared layout for SERVICE mails, design "B2" (Marco 2026-12-16: varm og personlig). Text wordmark "Mindforward",
// one white card with soft corners on the cream page, an optional top panel (Sofia waving in the welcome mail), the
// platform's dark ink button and a calm centred footer. Everything is inline-styled and table-based so Gmail,
// Outlook and Apple Mail render it the same. Dark mode: Apple Mail / iOS / Outlook.com follow DARK_CSS; Gmail and
// Outlook desktop invert the light colours themselves, which works because no text sits on an image.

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

const PUBLIC_APP_URL = "https://app.mindforward.dk";

/**
 * Absolute https URL for an image in public/ (mail clients cannot load relative or localhost images). Uses APP_URL or
 * NEXT_PUBLIC_APP_URL when it is a public https address, otherwise the live app, so a mail sent from a dev machine or a
 * preview still shows its pictures.
 */
export function emailAsset(path: string): string {
  const candidates = [process.env.APP_URL, process.env.NEXT_PUBLIC_APP_URL];
  const base = candidates.find((u) => u && /^https:\/\//.test(u) && !/localhost|127\.0\.0\.1/.test(u)) ?? PUBLIC_APP_URL;
  return `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Email-safe copies (PNG/JPG, never WebP) under public/img/mail/. */
export const MAIL_IMG = {
  sofiaAvatar: "/img/mail/sofia-avatar.jpg",
  sofiaWave: "/img/mail/sofia-vinker.png",
  moduleCover: (tool: string) => `/img/mail/${tool}-1.jpg`,
} as const;

/** A fixed vertical gap (spacer cell: margins on <p> are unreliable in Outlook). */
export function Gap({ h }: { h: number }) {
  return (
    <tr>
      <td style={{ height: `${h}px`, lineHeight: `${h}px`, fontSize: 0 }}>&nbsp;</td>
    </tr>
  );
}

/** One full-width table row. */
export function Row({
  children,
  align,
  className,
  style,
}: {
  children: ReactNode;
  align?: "center" | "left";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <tr>
      <td align={align} className={className} style={style}>
        {children}
      </td>
    </tr>
  );
}

/** A role="presentation" table with the email resets. */
export function Table({
  children,
  width = "100%",
  align,
  style,
  className,
}: {
  children: ReactNode;
  width?: string;
  align?: "center";
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <table
      role="presentation"
      width={width === "auto" ? undefined : width}
      cellPadding={0}
      cellSpacing={0}
      border={0}
      align={align}
      className={className}
      style={style}
    >
      <tbody>{children}</tbody>
    </table>
  );
}

/** Round Sofia avatar (head and shoulders). */
export function SofiaAvatar({ size, style }: { size: number; style?: CSSProperties }) {
  return (
    <Img
      src={emailAsset(MAIL_IMG.sofiaAvatar)}
      width={size}
      height={size}
      alt="Sofia"
      style={{ display: "block", width: `${size}px`, height: `${size}px`, borderRadius: `${size / 2}px`, border: 0, ...style }}
    />
  );
}

/** Centred B2 heading (28 px, bold). */
export function Title({ children }: { children: ReactNode }) {
  return (
    <p
      className="mf-ink mf-h1"
      style={{
        margin: 0,
        ...FONT.sans,
        fontSize: "28px",
        lineHeight: "36px",
        fontWeight: 700,
        letterSpacing: "-0.5px",
        color: C.ink,
        textAlign: "center",
      }}
    >
      {children}
    </p>
  );
}

/** Centred lead paragraph under the title. */
export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mf-body" style={{ margin: 0, ...FONT.sans, fontSize: "16px", lineHeight: "26px", color: C.body, textAlign: "center" }}>
      {children}
    </p>
  );
}

/** Small centred muted line. */
export function Note({ children, size = 14 }: { children: ReactNode; size?: 13 | 14 }) {
  return (
    <p
      className="mf-muted"
      style={{
        margin: 0,
        ...FONT.sans,
        fontSize: `${size}px`,
        lineHeight: size === 13 ? "20px" : "22px",
        color: C.muted,
        textAlign: "center",
      }}
    >
      {children}
    </p>
  );
}

/** The platform's dark ink button as a bulletproof table cell (no coral anywhere). */
export function InkButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Table width="auto" align="center">
      <tr>
        <td align="center" className="mf-btn" style={{ backgroundColor: C.button, borderRadius: "8px" }}>
          <a
            href={href}
            className="mf-btn"
            style={{
              display: "block",
              padding: "15px 26px",
              ...FONT.sans,
              fontSize: "16px",
              lineHeight: "20px",
              fontWeight: 600,
              color: C.buttonText,
              textDecoration: "none",
              borderRadius: "8px",
            }}
          >
            {children}
          </a>
        </td>
      </tr>
    </Table>
  );
}

/** Light box (step cards, "Var det ikke dig?", "Hvad er Mindforward?"). */
export function SoftBox({ children, padding = "16px 20px", radius = 12 }: { children: ReactNode; padding?: string; radius?: number }) {
  return (
    <Table>
      <tr>
        <td className="mf-soft" style={{ backgroundColor: C.soft, borderRadius: `${radius}px`, padding }}>
          {children}
        </td>
      </tr>
    </Table>
  );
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
  top,
  reason,
  bare = false,
}: {
  preview: string;
  children: ReactNode;
  locale?: Locale;
  /** Older templates end with "Har du ikke bedt om denne mail …"; the redesigned ones word their own note. */
  ignoreNote?: boolean;
  /** Full-bleed panel at the top of the card (the waving Sofia in the welcome mail). */
  top?: ReactNode;
  /** Footer line: why the recipient gets this mail. */
  reason?: string;
  /** The B2 templates lay out their own rows (children are <tr>s); older ones pass free content. */
  bare?: boolean;
}) {
  const t = getMessages(locale).email;
  const brand = emailBrand();
  const company = [brand.companyName, brand.cvr ? format(t.layout.cvr, { cvr: brand.cvr }) : null, brand.address]
    .filter(Boolean)
    .join(" · ");
  const footerText: CSSProperties = {
    margin: "0 0 6px",
    ...FONT.sans,
    fontSize: "12px",
    lineHeight: "19px",
    color: C.muted,
    textAlign: "center",
  };
  return (
    <Html lang={locale} dir="ltr">
      <Head>
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <style>{DARK_CSS + LEGACY_CSS}</style>
      </Head>
      <Preview>{preview}</Preview>
      <Body className="mf-page" style={{ margin: 0, padding: 0, backgroundColor: C.page, ...FONT.sans, WebkitTextSizeAdjust: "100%" }}>
        <Table className="mf-page" style={{ backgroundColor: C.page }}>
          <tr>
            <td align="center" className="mf-outer" style={{ padding: "0 12px" }}>
              <Table width="560" style={{ width: "100%", maxWidth: "560px" }}>
                <Gap h={32} />
                <Row align="center">
                  <span
                    className="mf-ink"
                    style={{ ...FONT.sans, fontSize: "22px", lineHeight: "28px", fontWeight: 700, letterSpacing: "-0.4px", color: C.ink }}
                  >
                    Mindforward
                  </span>
                </Row>
                <Gap h={24} />
                <tr>
                  <td
                    className="mf-card"
                    style={{ backgroundColor: C.card, border: `1px solid ${C.line}`, borderRadius: "20px", overflow: "hidden" }}
                  >
                    <Table>
                      {top && (
                        <tr>
                          <td
                            className="mf-soft"
                            align="center"
                            style={{ backgroundColor: C.panel, padding: "28px 0 0", borderRadius: "20px 20px 0 0" }}
                          >
                            {top}
                          </td>
                        </tr>
                      )}
                      <tr>
                        <td className={bare ? "mf-px" : "mf-px mf-legacy"} style={{ padding: "32px 44px 40px" }}>
                          {bare ? (
                            <Table>{children}</Table>
                          ) : (
                            <>
                              {children}
                              {ignoreNote && (
                                <P muted style={{ margin: "16px 0 0" }}>
                                  {t.ignoreNote}
                                </P>
                              )}
                            </>
                          )}
                        </td>
                      </tr>
                    </Table>
                  </td>
                </tr>
                <tr>
                  <td className="mf-px" style={{ padding: "24px 8px 40px" }}>
                    <Text className="mf-muted" style={footerText}>
                      {t.layout.helpLead}{" "}
                      <Link href={brand.helpUrl} className="mf-muted" style={{ color: C.muted, textDecoration: "underline" }}>
                        {t.layout.helpLink}
                      </Link>
                      .
                    </Text>
                    {reason && (
                      <Text className="mf-muted" style={footerText}>
                        {reason}
                      </Text>
                    )}
                    <Text className="mf-muted" style={{ ...footerText, margin: 0 }}>
                      {company}
                    </Text>
                  </td>
                </tr>
              </Table>
            </td>
          </tr>
        </Table>
      </Body>
    </Html>
  );
}
