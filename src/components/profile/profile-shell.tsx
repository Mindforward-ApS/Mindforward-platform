import type { ReactNode } from "react";
import { format } from "@/lib/i18n/client";
import { skipProfileStep } from "@/app/(learner)/profil/actions";
import { getT } from "@/server/i18n/locale";

// Frame for the work-profile steps in the platform look (Marco 2026-12-11): step bar and "Spring over" on top, then the
// heading, then the step's own content, which takes the rest of the window (it scrolls inside, the page never does).

export const PROFILE_STEPS = 3;
export const PF_CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
export const PF_ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
export const PF_INPUT = "h-10 w-full rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[14px] text-heading outline-none placeholder:text-heading/40 focus:border-[#141416]/40";
/** Button family: orange primary, white with a thin border, black. */
export const PF_BTN = "inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold transition";
export const PF_BTN_WHITE = `${PF_BTN} border border-[#e6e6e9] bg-pf-white text-heading hover:border-[#141416]/30`;

export async function ProfileShell({ step, eyebrow, title, lead, children }: { step: number; eyebrow?: string; title: string; lead?: ReactNode; children: ReactNode }) {
  const t = (await getT()).profile;
  const label = format(t.progress, { step, total: PROFILE_STEPS });
  return (
    <div data-pf-cream>
      <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex w-full max-w-[320px] flex-col gap-1.5">
            <span className="text-[12.5px] font-semibold text-heading/55">{label}</span>
            <span role="progressbar" aria-label={label} aria-valuemin={1} aria-valuemax={PROFILE_STEPS} aria-valuenow={step} className="grid grid-cols-3 gap-1.5">
              {Array.from({ length: PROFILE_STEPS }, (_, i) => (
                <span key={i} className="h-1.5 rounded-[2px] bg-[#e9e7ec]" style={i < step ? { background: PF_ORANGE } : undefined} />
              ))}
            </span>
          </div>
          <SkipButton />
        </div>
        <div className="max-w-3xl">
          {eyebrow && <span className="block text-[12.5px] font-semibold uppercase tracking-[0.06em] text-heading/50">{eyebrow}</span>}
          <h1 className="mt-0.5 text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-balance">{title}</h1>
          {lead && <p className="mt-1 text-[14px] text-heading/65">{lead}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}

export async function SkipButton() {
  return (
    <form action={skipProfileStep}>
      <button type="submit" className="shrink-0 text-[13px] font-semibold text-heading/60 underline decoration-heading/25 underline-offset-2 hover:text-heading hover:decoration-heading">
        {(await getT()).profile.skip}
      </button>
    </form>
  );
}
