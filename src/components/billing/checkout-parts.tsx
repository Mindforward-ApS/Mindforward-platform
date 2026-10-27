import Link from "next/link";
import { Badge, cx } from "@/components/ui/primitives";

// Presentational pieces for the checkout page. All amounts arrive formatted from config/DB.

/** A selectable plan card (a link, so the page stays server-rendered): monthly or yearly. */
export function PlanOption({ href, selected, name, amount, unit, selectedLabel, badge, note }: { href: string; selected: boolean; name: string; amount: string; unit: string; selectedLabel: string; badge?: string; note?: string }) {
  return (
    <Link
      href={href}
      role="radio"
      aria-checked={selected}
      scroll={false}
      replace
      className={cx("flex items-start gap-4 rounded-lg border bg-surface p-5 transition-[border-color,box-shadow] sm:p-6", selected ? "border-accent shadow-ring" : "border-line hover:border-line-strong")}
      data-testid="plan-option"
    >
      <span aria-hidden="true" className={cx("mt-1 grid size-5 shrink-0 place-items-center rounded-full", selected ? "bg-accent" : "border border-line-strong")}>
        {selected && <span className="size-2 rounded-full bg-on-accent" />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-title-3 text-ink">{name}</span>
          {badge && <Badge tone="success">{badge}</Badge>}
          {selected && (
            <Badge tone="accent" icon="check">
              {selectedLabel}
            </Badge>
          )}
        </span>
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-title-1 text-ink">{amount}</span>
          <span className="text-body-sm text-ink-muted">{unit}</span>
        </span>
        {note && <span className="text-caption text-ink-subtle line-through">{note}</span>}
      </span>
    </Link>
  );
}

/** One label/value row in the order summary. */
export function CheckoutRow({ label, value, numeric = false }: { label: string; value: string; numeric?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-body-sm text-ink-muted">{label}</dt>
      <dd className={cx("min-w-0 text-right text-body-sm text-ink [overflow-wrap:anywhere]", numeric && "tabular-nums")}>{value}</dd>
    </div>
  );
}
