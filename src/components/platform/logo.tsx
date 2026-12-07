// Mindforward logo (Marco 2026-11-30): the wordmark only, white text. The brain is no longer used.
export function MindforwardLogo({ className = "", size = 32 }: { className?: string; size?: number }) {
  return (
    <span className={`flex items-center text-pf-white ${className}`}>
      <span className="leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap" style={{ fontSize: `min(${Math.round(size * 0.8)}px, 6vw)` }}>
        Mindforward
      </span>
    </span>
  );
}
