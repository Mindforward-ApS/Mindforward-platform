// The button and field family (Marco 2026-12-11): black buttons (#201613, 8px), white buttons with a light grey edge,
// 8px fields, 10px cards, 4px tags. `auth` sizes follow the cream split screen (log ind), `app` the platform pages.
// Plain class strings so server components can use them; the pending-aware submit buttons live in family-buttons.tsx.

const darkLook = "rounded-[8px] bg-[#201613] font-semibold text-white transition hover:bg-[#2e1f1c] disabled:cursor-not-allowed disabled:opacity-50";
const lightLook =
  "rounded-[8px] border border-[#e6e6e9] bg-white font-semibold text-[#201613] transition hover:border-[#201613]/30 disabled:cursor-not-allowed disabled:opacity-50";
const sizes = {
  auth: "inline-flex h-[clamp(40px,6vh,56px)] items-center justify-center gap-2 px-5 text-[0.9375rem]",
  app: "inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13.5px]",
  lg: "inline-flex h-12 items-center justify-center gap-2 px-5 text-[15px]",
} as const;
export type FamilySize = keyof typeof sizes;

export const darkButton = (size: FamilySize = "auth", extra = "") => `${sizes[size]} ${darkLook} ${extra}`.trim();
export const lightButton = (size: FamilySize = "auth", extra = "") => `${sizes[size]} ${lightLook} ${extra}`.trim();

/** Text fields: the log-in field on cream, the platform field on the grey page. */
export const authField =
  "h-[clamp(40px,6vh,52px)] w-full rounded-[8px] border border-web-line-strong bg-web-white px-4 text-[0.9375rem] text-web-ink outline-none transition placeholder:text-web-muted/70 focus:border-web-ink focus:ring-2 focus:ring-web-ink/10";
export const appField = "h-10 w-full rounded-[8px] border border-[#e6e6e9] bg-white px-3 text-[14px] text-heading outline-none focus:border-[#141416]/40";

/** White platform card. */
export const appCard = "rounded-[10px] border border-[#e6e6e9] bg-white";

/** Small grey tag. */
export const tag = "inline-flex items-center gap-1 rounded-[4px] bg-[#f0f0f2] px-2 py-0.5 text-[12px] font-semibold text-[#141416]/75";

/** Inline link in ink (never the old red). */
export const inkLink = "font-semibold text-web-ink underline decoration-web-ink/25 underline-offset-[3px] transition hover:decoration-web-ink";
