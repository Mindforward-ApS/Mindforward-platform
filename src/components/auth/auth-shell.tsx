import type { ReactNode } from "react";
import { BrandPanel } from "@/components/onboarding/frame";
import { LegalLine } from "@/components/onboarding/legal-line";
import { AppIcon, type IconName } from "@/components/ui/icons";

// Layout pieces for the focused auth flows (log ind, tjek din mail, invitations, the public certificate), in the
// look of the approved sign-up (Marco 2026-12-11): the brown panel to the left, the content on cream to the right.

export function AuthMain({ children, steps }: { children: ReactNode; aside?: ReactNode; steps?: Parameters<typeof BrandPanel>[0]["steps"] }) {
  return (
    <div className="grid min-h-svh bg-web-bg font-site lg:h-svh lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:overflow-hidden">
      <BrandPanel steps={steps} />
      <main className="flex flex-col px-5 py-6 sm:px-10 lg:h-svh lg:overflow-y-auto lg:px-[clamp(40px,7vw,120px)] lg:py-[clamp(16px,3.4vh,56px)]">
        <span className="text-[22px] leading-none font-extrabold tracking-[-0.03em] text-web-ink lg:hidden">Mindforward</span>
        <div className="mx-auto flex w-full max-w-[42rem] flex-1 flex-col justify-center py-[clamp(8px,2.4vh,40px)]">{children}</div>
        <LegalLine />
      </main>
    </div>
  );
}

/** Heading, lead and body on the cream page; an optional footer line under it. */
export function AuthCard({
  icon,
  iconTone = "accent",
  eyebrow,
  title,
  lead,
  footer,
  children,
  ...rest
}: {
  icon?: IconName;
  iconTone?: "accent" | "success" | "neutral";
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  "data-testid"?: string;
}) {
  const tone = iconTone === "success" ? "mint" : iconTone === "neutral" ? "slate" : "blue";
  return (
    <section className="flex flex-col gap-[clamp(14px,3vh,32px)]" {...rest}>
      <header className="flex flex-col gap-[clamp(6px,1.4vh,14px)]">
        {icon && <AppIcon name={icon} tone={tone} size="lg" className="mb-1" />}
        {eyebrow && <p className="text-[0.8125rem] font-medium tracking-[0.08em] text-web-muted uppercase">{eyebrow}</p>}
        <h1 className="text-[clamp(1.75rem,4.4vh,2.375rem)] leading-tight font-semibold tracking-[-0.02em] text-web-ink">{title}</h1>
        {lead && <div className="max-w-[34rem] text-[clamp(1rem,2.2vh,1.1875rem)] leading-relaxed text-web-body">{lead}</div>}
      </header>
      {children}
      {footer && <div className="text-center text-[0.9375rem] text-web-body">{footer}</div>}
    </section>
  );
}

/** Kept for callers that still pass it; the brown panel replaces the old welcome figure. */
export function AuthWelcome(_props: { greeting: ReactNode }) {
  return null;
}
