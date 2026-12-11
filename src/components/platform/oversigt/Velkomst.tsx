"use client";

// Welcome message in the top bar above the Miwa card, on the dashboard (Marco 2026-12-06): one line in bigger type, no
// sub text, and a new message every time you log in.
// "Log in" = a new browser session: the first visit in a session moves to the next message (counter in localStorage)
// and keeps it for the rest of the session (sessionStorage), so it doesn't change on every page view.
import { useSyncExternalStore } from "react";

const MESSAGES: { t: string }[] = [
  { t: "Godt at se dig igen, {navn}" },
  { t: "Klar til en ny dag med AI?" },
  { t: "Velkommen tilbage, {navn}" },
  { t: "Hej {navn}, dejligt du kiggede forbi" },
  { t: "Du er godt på vej, {navn}" },
  { t: "Hvad vil du lære i dag?" },
  { t: "{hilsen}, {navn}" },
];

function pick(): number {
  try {
    const now = sessionStorage.getItem("mf-velkomst");
    if (now !== null) return Number(now) % MESSAGES.length;
    const next = (Number(localStorage.getItem("mf-velkomst-n") ?? "-1") + 1) % MESSAGES.length;
    localStorage.setItem("mf-velkomst-n", String(next));
    sessionStorage.setItem("mf-velkomst", String(next));
    return next;
  } catch {
    return Math.floor(Math.random() * MESSAGES.length);
  }
}

// Picked once per page load in the browser; the server renders nothing (it can't see storage or the viewer's clock).
let chosen: number | null = null;
const read = () => (chosen ??= pick());
const noop = () => () => {};

/** The welcome line for this session (null until the browser has picked one). */
export function useVelkomst(name: string): string | null {
  const i = useSyncExternalStore(noop, read, () => -1);
  const hour = i < 0 ? 12 : new Date().getHours();
  const hilsen = hour < 10 ? "Godmorgen" : hour < 18 ? "Goddag" : "Godaften";
  const fill = (s: string) => (name ? s.replace("{navn}", name) : s.replace(/,? \{navn\}/, "")).replace("{hilsen}", hilsen);
  const m = i < 0 ? null : MESSAGES[i];
  return m ? fill(m.t) : null;
}

export function Velkomst({ name }: { name: string }) {
  const text = useVelkomst(name);
  const show = `transition-opacity duration-300 ${text ? "opacity-100" : "opacity-0"}`;
  return (
    <p aria-label="Velkommen" role="status" className={`hidden truncate text-[30px] font-bold leading-tight tracking-[-0.025em] text-[#141416] lg:block ${show}`}>{text ?? "\u00a0"}</p>
  );
}
