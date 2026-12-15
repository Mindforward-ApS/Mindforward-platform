// Log ind, Tjek din mail, invitations (Marco 2026-12-11): the same split screen as the sign-up and onboarding — the
// brown panel to the left, the content on the cream page to the right. The legal links sit inside the frame.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="indhold" className="flex flex-1 flex-col bg-web-bg font-site text-web-ink">
      {children}
    </div>
  );
}
