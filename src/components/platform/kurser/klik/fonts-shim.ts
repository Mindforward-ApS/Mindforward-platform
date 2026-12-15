// Stand-in for @remotion/google-fonts in the copied app screens. Fonts are self-hosted (no Google Fonts requests):
// Inter comes from tokens.css, Source Serif 4 from public/klik/fonts (added once as @font-face on first use).
type Loader = (style?: string, opts?: unknown) => { fontFamily: string };

function face(family: string, css: string): Loader {
  const id = `klik-font-${family.replace(/\W/g, "")}`;
  return () => {
    if (css && typeof document !== "undefined" && !document.getElementById(id)) {
      const el = document.createElement("style");
      el.id = id;
      el.textContent = css;
      document.head.appendChild(el);
    }
    return { fontFamily: `"${family}"` };
  };
}

const serif = (sub: string, range: string) =>
  `@font-face{font-family:"Source Serif 4";font-style:normal;font-weight:400;font-display:swap;src:url(/klik/fonts/source-serif-4-${sub}-400.woff2) format("woff2");unicode-range:${range}}`;

export const Inter = face("Inter", "");
export const SourceSerif4 = face(
  "Source Serif 4",
  serif("latin", "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD") +
    serif("latin-ext", "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF"),
);
