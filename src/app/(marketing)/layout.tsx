// Public one-button pages (afmeld, samtykke): the same cream split screen as log ind (Marco 2026-12-12), so the old
// header and footer are gone; each page renders AuthMain with the legal links at the bottom.
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="indhold" className="flex flex-1 flex-col bg-web-bg font-site text-web-ink">
      {children}
    </div>
  );
}
