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
} as const;

const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const MONO = '"SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", "Courier New", monospace';

// Apple Mail / iOS Mail / Outlook.com ([data-ogsc]) honour these; !important beats the inline styles.
export const DARK_CSS = `
:root { color-scheme: light dark; supported-color-schemes: light dark; }
@media (prefers-color-scheme: dark) {
  .mf-page { background-color: #14100f !important; }
  .mf-card { background-color: #1f1a18 !important; border-color: #3a322f !important; }
  .mf-ink { color: #f5efec !important; }
  .mf-body { color: #d6cdca !important; }
  .mf-muted { color: #a59c99 !important; }
  .mf-code { background-color: #2a2321 !important; border-color: #4a403c !important; color: #ffffff !important; }
  .mf-box { background-color: #2a2321 !important; border-color: #4a403c !important; }
  .mf-btn { background-color: #f5efec !important; color: #17100e !important; }
}
[data-ogsc] .mf-page { background-color: #14100f !important; }
[data-ogsc] .mf-card { background-color: #1f1a18 !important; border-color: #3a322f !important; }
[data-ogsc] .mf-ink { color: #f5efec !important; }
[data-ogsc] .mf-body { color: #d6cdca !important; }
[data-ogsc] .mf-muted { color: #a59c99 !important; }
[data-ogsc] .mf-code { background-color: #2a2321 !important; border-color: #4a403c !important; color: #ffffff !important; }
[data-ogsc] .mf-box { background-color: #2a2321 !important; border-color: #4a403c !important; }
[data-ogsc] .mf-btn { background-color: #f5efec !important; color: #17100e !important; }
@media only screen and (max-width: 480px) {
  .mf-card { padding: 28px 22px !important; }
  .mf-h1 { font-size: 22px !important; line-height: 30px !important; }
  .mf-code { font-size: 30px !important; letter-spacing: 6px !important; }
}
`;

export const FONT = { sans: { fontFamily: SANS }, mono: { fontFamily: MONO } } as const;
