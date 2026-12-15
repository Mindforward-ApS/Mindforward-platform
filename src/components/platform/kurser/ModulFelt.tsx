// Billedfeltet på et modulkort (Kurser, Dashboard): de nye moduler har ingen billeder endnu, så feltet er platformens
// brune flade med modulets nummer i vores orange og kursets navn (Marco 2026-12-09).
import { BrandIcon } from "@/components/ui/brand-icon";

const STAGE = "radial-gradient(120% 70% at 85% 0%, oklch(0.42 0.08 32 / 0.55), transparent 70%), linear-gradient(160deg, #2e1f1c 0%, #201613 55%, #1a0f0c 100%)";
const ORANGE_TEXT = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

// Modules with a cover picture (Marco 2026-12-10/11, the rest made with Higgsfield in the approved style):
// public/img/moduler/<tool or forstaa-ai>-<nr>.webp. A module without one keeps the brown field.
const COVER_VERSION = "2026-12-11g";
const COVERS = new Set(["chatgpt-1", "chatgpt-2", "chatgpt-3", "chatgpt-4", "chatgpt-5", "chatgpt-6", "chatgpt-7", "claude-1", "claude-2", "claude-3", "claude-4", "claude-5", "claude-6", "claude-7", "claude-8", "copilot-1", "copilot-2", "copilot-3", "copilot-4", "copilot-5", "copilot-6", "copilot-7", "copilot-8", "forstaa-ai-1", "forstaa-ai-2", "forstaa-ai-3", "forstaa-ai-4", "forstaa-ai-5", "forstaa-ai-6", ...[1, 2, 3, 4, 5, 6].flatMap((n) => [`forstaa-ai-chatgpt-${n}`, `forstaa-ai-copilot-${n}`])]);

type Tool = "chatgpt" | "claude" | "copilot";

/** The cover file for a module. Forstå AI follows the colours of the tool you work in (Marco 2026-12-11): ChatGPT and
 *  Copilot have their own versions, Claude (and no tool yet) uses the orange ones. */
function coverKey(kursus: string, tool: Tool | null, nr: number, colorTool: Tool | null | undefined) {
  if (tool) return `${tool}-${nr}`;
  // The course title arrives in the learner's language (Understand AI in English).
  if (kursus !== "Forstå AI" && kursus !== "Understand AI") return `-${nr}`;
  const own = colorTool && colorTool !== "claude" ? `forstaa-ai-${colorTool}-${nr}` : "";
  return own && COVERS.has(own) ? own : `forstaa-ai-${nr}`;
}

export function ModulFelt({ kursus, tool, nr, colorTool, muted = false, className = "" }: { kursus: string; tool: Tool | null; nr: number; colorTool?: Tool | null; muted?: boolean; className?: string }) {
  const key = coverKey(kursus, tool, nr, colorTool);
  // ?v= changes when the covers are replaced, so browsers fetch the new files instead of their cached copy.
  const cover = COVERS.has(key) ? `/img/moduler/${key}.webp?v=${COVER_VERSION}` : null;
  if (cover) {
    return (
      <span aria-hidden className={`${className.includes("absolute") ? "" : "relative"} block overflow-hidden bg-[#f4f4f6] ${muted ? "opacity-70" : ""} ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- small static WebP from /public */}
        <img src={cover} alt="" className="absolute inset-0 size-full object-cover" draggable={false} />
      </span>
    );
  }
  return (
    <span aria-hidden className={`${className.includes("absolute") ? "" : "relative"} block overflow-hidden ${muted ? "opacity-70 grayscale-[0.4]" : ""} ${className}`} style={{ background: STAGE }}>
      <span className="absolute top-2.5 left-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.04em] text-white/80 uppercase">
        {tool && <BrandIcon brand={tool} size={16} className="rounded-[4px]" />}
        {kursus}
      </span>
      <span className="absolute right-3 bottom-0 bg-clip-text text-[clamp(44px,7vh,72px)] leading-[1.05] font-extrabold tracking-[-0.04em] text-transparent" style={{ backgroundImage: ORANGE_TEXT }}>
        {nr}
      </span>
    </span>
  );
}
