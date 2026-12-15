"use client";

// Welcome message in the Sofia card on the dashboard (Marco 2026-12-06): one line in bigger type, no sub text, and a
// new message every time you log in. The very first visit says welcome (never "Godt at se dig igen"), and "Du er godt på
// vej" only shows once the learner has finished a lesson (FEJLLISTE 32, 70).
// "Log in" = a new browser session: the first visit in a session moves to the next message (counter in localStorage)
// and keeps it for the rest of the session (sessionStorage), so it doesn't change on every page view.
import { useSyncExternalStore } from "react";
import { useT } from "@/components/i18n/I18nProvider";

// The messages are t.app.welcome.messages; the count is the same in every language.
const COUNT = 7;
/** "Du er godt på vej": only after the first finished lesson. */
const ON_THE_WAY = 4;
/** The first session ever in this browser: t.app.welcome.first. */
const FIRST = -2;

function pick(): number {
  try {
    const now = sessionStorage.getItem("mf-velkomst");
    if (now !== null) return Number(now) === FIRST ? FIRST : Number(now) % COUNT;
    const seen = localStorage.getItem("mf-velkomst-n");
    if (seen === null) {
      localStorage.setItem("mf-velkomst-n", "-1");
      sessionStorage.setItem("mf-velkomst", String(FIRST));
      return FIRST;
    }
    const next = (Number(seen) + 1) % COUNT;
    localStorage.setItem("mf-velkomst-n", String(next));
    sessionStorage.setItem("mf-velkomst", String(next));
    return next;
  } catch {
    return Math.floor(Math.random() * COUNT);
  }
}

// Picked once per page load in the browser; the server renders nothing (it can't see storage or the viewer's clock).
let chosen: number | null = null;
const read = () => (chosen ??= pick());
const noop = () => () => {};

/** The welcome line for this session (null until the browser has picked one). `started`: has finished a lesson. */
export function useVelkomst(name: string, started = true): string | null {
  const tw = useT().app.welcome;
  const i = useSyncExternalStore(noop, read, () => -1);
  const hour = i === -1 ? 12 : new Date().getHours();
  const greeting = hour < 10 ? tw.morning : hour < 18 ? tw.day : tw.evening;
  const fill = (s: string) => (name ? s.replace("{name}", name) : s.replace(/,? \{name\}/, "")).replace("{greeting}", greeting);
  if (i === FIRST) return fill(tw.first);
  const m = i < 0 ? null : tw.messages[(i === ON_THE_WAY && !started ? ON_THE_WAY + 1 : i) as 0];
  return m ? fill(m) : null;
}

export function Velkomst({ name }: { name: string }) {
  const text = useVelkomst(name);
  const aria = useT().app.welcome.aria;
  const show = `transition-opacity duration-300 ${text ? "opacity-100" : "opacity-0"}`;
  return (
    <p aria-label={aria} role="status" className={`hidden truncate text-[30px] font-bold leading-tight tracking-[-0.025em] text-[#141416] lg:block ${show}`}>{text ?? "\u00a0"}</p>
  );
}
