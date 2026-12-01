import {
  ArchiveIcon, ChatCircleTextIcon, ClipboardTextIcon, CaretRightIcon, LockSimpleIcon, ScalesIcon, ShareNetworkIcon,
  ShieldCheckIcon, TargetIcon, UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { ComponentType } from "react";
import type { IconProps } from "@phosphor-icons/react";

type Icon = ComponentType<IconProps>;

export interface LegalSection { heading: string; body?: readonly string[]; list?: readonly string[] }

// One orange icon per row, as in the reference; cycles when a page has more rows than icons.
const ICONS: Icon[] = [UsersThreeIcon, ClipboardTextIcon, TargetIcon, ShareNetworkIcon, ArchiveIcon, ScalesIcon, ChatCircleTextIcon, ShieldCheckIcon, LockSimpleIcon];

/** Stable, readable anchor ids from Danish headings ("Hvem er dataansvarlig" → "hvem-er-dataansvarlig"). */
export function anchor(heading: string): string {
  return heading.toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/å/g, "aa").normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** Numbered rows that fold open (native <details>, works without JS). Wording is shown verbatim.
 *  Pages with only a few sections show them open, so the full-height card is filled with text, not tall empty rows. */
export function LegalSections({ sections }: { sections: readonly LegalSection[] }) {
  const few = sections.length <= 4;
  return (
    <ol className="flex min-h-full flex-col divide-y divide-[#f3eeeb]">
      {sections.map((s, i) => {
        const Icon = ICONS[i % ICONS.length];
        const id = anchor(s.heading.replace(/^\d+\.\s*/, ""));
        return (
          <li key={s.heading} id={id} className={`flex flex-col scroll-mt-24 ${few ? "" : "flex-1 justify-center"}`}>
            <details className="group" open={few}>
              <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-3.5 transition hover:bg-[#faf7f5] [&::-webkit-details-marker]:hidden">
                <Icon size={22} weight="duotone" className="shrink-0 text-[#FF7A2F]" aria-hidden />
                <span className="min-w-0 flex-1 text-[15px] font-bold">{/^\d+\./.test(s.heading) ? s.heading : `${i + 1}. ${s.heading}`}</span>
                <CaretRightIcon size={15} weight="bold" className="shrink-0 transition-transform group-open:rotate-90" aria-hidden />
              </summary>
              <div className="flex flex-col gap-3 px-5 pb-5 pl-[62px] text-[14.5px] leading-relaxed text-[#201613]/85">
                {s.body?.map((b) => <p key={b}>{b}</p>)}
                {s.list && (
                  <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-[#FF7A2F]">
                    {s.list.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                )}
              </div>
            </details>
          </li>
        );
      })}
    </ol>
  );
}
