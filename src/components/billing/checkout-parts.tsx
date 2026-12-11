import { Icon } from "@/components/ui/icons";
import { tag } from "@/components/ui/family";

// Presentational pieces for the checkout page. All amounts arrive formatted from config/DB. Platform look
// (Marco 2026-12-12): white 10px cards, the selected state in grey, 4px tags — no old red.

/** The chosen plan as a selected choice card (B2C has one plan; the card shows it is the one being bought). */
export function PlanChoice({ name, amount, unit, selectedLabel }: { name: string; amount: string; unit: string; selectedLabel: string }) {
  return (
    <div aria-current="true" className="flex items-start gap-3.5 rounded-[10px] border border-[#141416]/35 bg-white p-5">
      <span aria-hidden="true" className="mt-1 grid size-[18px] shrink-0 place-items-center rounded-full border-[5px] border-[#201613] bg-white" />
      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-[15px] font-semibold text-heading">{name}</p>
          <p className="flex items-baseline gap-2">
            <span className="text-[30px] leading-none font-extrabold tracking-[-0.025em] text-heading">{amount}</span>
            <span className="text-[13px] text-heading/60">{unit}</span>
          </p>
        </div>
        <span className={tag}>
          <Icon name="check" size={12} />
          {selectedLabel}
        </span>
      </div>
    </div>
  );
}

/** One label/value row in the order summary. */
export function CheckoutRow({ label, value, numeric = false }: { label: string; value: string; numeric?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-[13px] text-[#141416]/60">{label}</dt>
      <dd className={`min-w-0 text-right text-[13.5px] text-[#141416] [overflow-wrap:anywhere] ${numeric ? "tabular-nums" : ""}`}>{value}</dd>
    </div>
  );
}
