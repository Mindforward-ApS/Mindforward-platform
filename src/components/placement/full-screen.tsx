import type { ReactNode } from "react";

// The niveautest pages live under the (shared) layout (app shell when signed in, public header + footer when signed
// out), but they use the onboarding frame, which owns the whole screen. This lays the frame over the shell and stops
// the page behind it from scrolling, so the split screen never scrolls on desktop (Marco 2026-12-12).
export function FullScreen({ children }: { children: ReactNode }) {
  return (
    <div data-placement-screen className="fixed inset-0 z-40 overflow-y-auto bg-web-bg font-site text-web-ink">
      <style>{"html:has([data-placement-screen]) body{height:100svh;overflow:hidden}"}</style>
      {children}
    </div>
  );
}
