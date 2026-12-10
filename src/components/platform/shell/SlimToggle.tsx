"use client";

// Fold the sidebar in to icons only, and out again (Marco 2026-11-30). Remembered in this browser.
import { useEffect, useState } from "react";
import { SidebarSimpleIcon } from "@phosphor-icons/react";

export function SlimToggle() {
  const [slim, setSlim] = useState(false);
  useEffect(() => {
    try { const v = localStorage.getItem("menu-slim") === "1"; document.documentElement.dataset.slim = v ? "1" : ""; const id = setTimeout(() => setSlim(v), 0); return () => clearTimeout(id); } catch {}
  }, []);
  const toggle = () => { const v = !slim; setSlim(v); document.documentElement.dataset.slim = v ? "1" : ""; try { localStorage.setItem("menu-slim", v ? "1" : "0"); } catch {} };
  return (
    <button type="button" data-slim-toggle onClick={toggle} aria-pressed={slim} aria-label={slim ? "Vis menuen" : "Skjul menuen"} title={slim ? "Vis menuen" : "Skjul menuen"}
      className="hidden size-10 shrink-0 place-items-center rounded-[10px] bg-pf-white text-heading shadow-[0_1px_2px_rgba(32,22,19,.05)] transition hover:bg-[var(--pf-f3eeeb)] lg:grid">
      <SidebarSimpleIcon size={20} />
    </button>
  );
}
