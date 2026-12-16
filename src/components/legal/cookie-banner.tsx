"use client";

import { useEffect, useState } from "react";
import { inkLink, lightButton } from "@/components/ui/family";

// Cookie banner (docs/00 § 10a, docs/10 § 3): defaults to necessary-only; "Kun nødvendige" is exactly as prominent
// as "Accepter statistik". No analytics is loaded in M5 — the choice is only stored in a first-party cookie.
// Rendered in normal page flow (not as an overlay) so it never covers content or form buttons.

export const COOKIE_CHOICE = "greb_cookie_choice";
const OPEN_EVENT = "greb:cookie-settings";
/** M10: fired on every choice so analytics (PostHog) can switch persistence without a reload. */
export const COOKIE_CHOICE_EVENT = "greb:cookie-choice";
const MAX_AGE = 180 * 24 * 60 * 60;

export type CookieChoice = "necessary" | "statistics";

export function readCookieChoice(cookieHeader: string): CookieChoice | null {
  const value = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE_CHOICE}=`))
    ?.slice(COOKIE_CHOICE.length + 1);
  return value === "v1.necessary" ? "necessary" : value === "v1.statistics" ? "statistics" : null;
}

interface Strings {
  label: string;
  title: string;
  body: string;
  necessaryOnly: string;
  acceptStatistics: string;
  readMore: string;
}

export function CookieBanner({ t }: { t: Strings }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Reading document.cookie must happen after hydration; the banner is client-only by design. The choice is also kept
    // in localStorage (FEJLLISTE 76: a choice made while the page was still loading could be lost, and the banner came
    // back on the next page); either one counts.
    let saved: string | null = null;
    try { saved = localStorage.getItem(COOKIE_CHOICE); } catch { /* private mode */ }
    const none = readCookieChoice(document.cookie) === null && saved !== "necessary" && saved !== "statistics";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(none);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  function choose(choice: CookieChoice) {
    document.cookie = `${COOKIE_CHOICE}=v1.${choice}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    try { localStorage.setItem(COOKIE_CHOICE, choice); } catch { /* private mode */ }
    setOpen(false);
    window.dispatchEvent(new CustomEvent<CookieChoice>(COOKIE_CHOICE_EVENT, { detail: choice }));
  }

  if (!open) return null;
  return (
    <section aria-label={t.label} className="border-b border-[#e6e6e9] bg-white print:hidden" data-testid="cookie-banner">
      <div className="mx-auto flex max-w-app flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex max-w-read flex-col gap-1">
          <h2 className="text-label font-semibold text-[#141416]">{t.title}</h2>
          <p className="text-body-sm text-[#141416]/65">
            {t.body}{" "}
            <a className={inkLink} href="/cookies">
              {t.readMore}
            </a>
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {/* Same element, same classes: neither choice is visually preferred. */}
          <button type="button" className={lightButton("app")} onClick={() => choose("necessary")}>
            {t.necessaryOnly}
          </button>
          <button type="button" className={lightButton("app")} onClick={() => choose("statistics")}>
            {t.acceptStatistics}
          </button>
        </div>
      </div>
    </section>
  );
}

export function CookieSettingsButton({ children }: { children: string }) {
  return (
    <button type="button" className="text-left transition-colors hover:text-ink" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {children}
    </button>
  );
}
