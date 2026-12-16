// Email design tokens. Mail clients cannot read the CSS variables in src/styles/tokens.css, so the email layout gets
// the same palette as solid values here (allow-listed in scripts/check-tokens.ts, like tokens.css).

// Palette from the Mindforward website (src/styles/tokens.css --mf-web-*), flattened to solid hex for email.
export const C = {
  page: "#faf6f3",
  card: "#ffffff",
  line: "#ece6e2",
  ink: "#17100e",
  body: "#433b39",
  muted: "#6a615f",
  button: "#201613",
  buttonText: "#ffffff",
  codeBg: "#f6f1ee",
  codeLine: "#e6ddd8",
  // Light step cards, code tiles and the Sofia panel (design B2, Marco 2026-12-16).
  soft: "#faf6f3",
  panel: "#f3eeeb",
} as const;

const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const MONO = '"SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", "Courier New", monospace';

// Apple Mail / iOS Mail / Outlook.com ([data-ogsc]) honour these; !important beats the inline styles. Gmail and Outlook
// desktop invert the light palette themselves, which works because no text sits on an image.
export const DARK_CSS = `
:root { color-scheme: light dark; supported-color-schemes: light dark; }
@media (prefers-color-scheme: dark) {
  .mf-page { background-color: #14100f !important; }
  .mf-card { background-color: #1f1a18 !important; border-color: #3a322f !important; }
  .mf-soft { background-color: #2a2321 !important; border-color: #4a403c !important; }
  .mf-ink { color: #f5efec !important; }
  .mf-body { color: #d6cdca !important; }
  .mf-muted { color: #a59c99 !important; }
  .mf-line { border-color: #3a322f !important; }
  .mf-code { background-color: #2a2321 !important; border-color: #4a403c !important; color: #ffffff !important; }
  .mf-box { background-color: #2a2321 !important; border-color: #4a403c !important; }
  .mf-btn { background-color: #f5efec !important; color: #17100e !important; }
}
[data-ogsc] .mf-page { background-color: #14100f !important; }
[data-ogsc] .mf-card { background-color: #1f1a18 !important; border-color: #3a322f !important; }
[data-ogsc] .mf-soft { background-color: #2a2321 !important; border-color: #4a403c !important; }
[data-ogsc] .mf-ink { color: #f5efec !important; }
[data-ogsc] .mf-body { color: #d6cdca !important; }
[data-ogsc] .mf-muted { color: #a59c99 !important; }
[data-ogsc] .mf-line { border-color: #3a322f !important; }
[data-ogsc] .mf-code { background-color: #2a2321 !important; border-color: #4a403c !important; color: #ffffff !important; }
[data-ogsc] .mf-box { background-color: #2a2321 !important; border-color: #4a403c !important; }
[data-ogsc] .mf-btn { background-color: #f5efec !important; color: #17100e !important; }
@media only screen and (max-width: 480px) {
  .mf-px { padding-left: 22px !important; padding-right: 22px !important; }
  .mf-outer { padding-left: 10px !important; padding-right: 10px !important; }
  .mf-h1 { font-size: 24px !important; line-height: 31px !important; }
  .mf-tile { width: 40px !important; height: 50px !important; font-size: 24px !important; line-height: 50px !important; }
  .mf-code { font-size: 30px !important; letter-spacing: 6px !important; }
  .mf-thumb { width: 96px !important; height: 54px !important; }
  .mf-thumbcell { width: 108px !important; }
}
`;

// Older SERVICE templates (receipts, reminders, reports) use React Email's plain Heading/Text/Link/Button. These rules
// give them the B2 type and colours inside the card without touching each template.
export const LEGACY_CSS = `
.mf-legacy h1:not([class]) { margin: 0 0 12px; font-size: 24px; line-height: 32px; font-weight: 700; letter-spacing: -0.3px; color: ${C.ink}; }
.mf-legacy h2:not([class]) { margin: 24px 0 8px; font-size: 16px; line-height: 24px; font-weight: 700; color: ${C.ink}; }
.mf-legacy p:not([class]) { color: ${C.body}; font-size: 15px; line-height: 24px; }
.mf-legacy a:not([class]) { color: ${C.ink} !important; text-decoration: underline; }
.mf-legacy a[style*="inline-block"]:not([class]) { background-color: ${C.button} !important; color: ${C.buttonText} !important; text-decoration: none; padding: 14px 24px; border-radius: 8px; font-weight: 600; font-size: 15px; margin: 4px 0 8px; }
@media (prefers-color-scheme: dark) {
  .mf-legacy h1:not([class]), .mf-legacy h2:not([class]), .mf-legacy a:not([class]) { color: #f5efec !important; }
  .mf-legacy a[style*="inline-block"]:not([class]) { background-color: #f5efec !important; color: #17100e !important; }
  .mf-legacy p:not([class]) { color: #d6cdca !important; }
}
`;

export const FONT = { sans: { fontFamily: SANS }, mono: { fontFamily: MONO } } as const;
