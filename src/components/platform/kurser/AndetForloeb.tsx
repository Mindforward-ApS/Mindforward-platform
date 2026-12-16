import Link from "next/link";
import { ArrowRightIcon, CompassIcon } from "@phosphor-icons/react/dist/ssr";
import { format } from "@/lib/i18n/client";
import type { Tool } from "@/lib/kurser-retning";
import { getT } from "@/server/i18n/locale";

// A direct link to another tool's course, lesson or exam (Marco 2026-12-15): the learner only has their own course, so
// this says which course they follow and where to switch. Never a dead end, never the other course's content.

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const NAME: Record<Tool, string> = { chatgpt: "ChatGPT", claude: "Claude", copilot: "Copilot" };

export async function AndetForloeb({ chosen, other }: { chosen: Tool | null; other: Tool }) {
  const t = (await getT()).learn.otherCourse;
  return (
    <div data-pf-cream>
      <div className="flex flex-col gap-3 pt-2 text-heading lg:-ml-3">
        <section className="max-w-[640px] rounded-[10px] border bg-pf-white p-6" style={{ borderColor: "var(--pf-ebe4e0)" }} data-testid="andet-forloeb">
          <span aria-hidden className="grid size-11 place-items-center rounded-full bg-[#f4f4f6] text-heading/70">
            <CompassIcon size={20} weight="bold" />
          </span>
          <h1 className="mt-4 text-[24px] leading-tight font-semibold tracking-[-0.02em]">{chosen ? format(t.title, { tool: NAME[chosen] }) : t.noToolTitle}</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-heading/75">{chosen ? format(t.body, { other: NAME[other] }) : t.noTool}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {chosen && (
              <Link href={`/forloeb/${chosen}`} className="inline-flex h-10 items-center gap-2 rounded-[8px] px-5 text-[13.5px] font-semibold text-pf-white hover:brightness-105" style={{ background: ORANGE }}>
                {format(t.toOwn, { tool: NAME[chosen] })}
                <ArrowRightIcon size={15} weight="bold" aria-hidden />
              </Link>
            )}
            <Link href="/konto?fane=laering" className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">
              {t.toSettings}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
