// Sign-up + onboarding (Marco 2026-12-11): full-height split screen; the legal links sit inside the frame.
export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 flex-col bg-web-bg font-site text-web-ink">{children}</div>;
}
