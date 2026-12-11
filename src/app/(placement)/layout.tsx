// The level test (Marco 2026-12-12): its own full-screen split frame (the onboarding frame) — no app shell, no public
// header, so the frame owns the whole screen and never scrolls.
export default function PlacementLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 flex-col bg-web-bg font-site text-web-ink">{children}</div>;
}
