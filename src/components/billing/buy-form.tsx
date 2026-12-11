"use client";

import { useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { darkButton } from "@/components/ui/family";
import { Icon } from "@/components/ui/icons";

// B2C checkout form (docs/07-betaling.md § 8.1): two UNTICKED declarations, the price in bold directly
// above the button, button text exactly "Køb". Price text arrives formatted from config/DB (never written here).
// Platform look (Marco 2026-12-12): ink checkboxes, the family's black button.
export function BuyForm(props: {
  action: (formData: FormData) => void | Promise<void>;
  immediateAccessText: string;
  withdrawalLossAckText: string;
  renewLine: string;
  price: string;
  buyLabel: string;
  requiredHint: string;
  legend: string;
}) {
  const [immediate, setImmediate] = useState(false);
  const [ack, setAck] = useState(false);
  const ready = immediate && ack;
  return (
    <form action={props.action} className="flex flex-col gap-3.5">
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-[13.5px] font-semibold text-heading">{props.legend}</legend>
        <Declaration name="immediateAccess" checked={immediate} onChange={setImmediate}>
          {props.immediateAccessText}
        </Declaration>
        <Declaration name="withdrawalLossAck" checked={ack} onChange={setAck}>
          {props.withdrawalLossAckText}
        </Declaration>
      </fieldset>
      <p aria-live="polite" className="flex items-start gap-2 text-[12.5px] text-heading/60 empty:hidden">
        {!ready && (
          <>
            <Icon name="info" size={14} className="mt-px" />
            {props.requiredHint}
          </>
        )}
      </p>
      <div className="flex flex-col gap-2 border-t border-[#f0f0f2] pt-3.5">
        <p className="text-[12.5px] text-heading/60">{props.renewLine}</p>
        <p data-testid="checkout-price" className="text-[18px] text-heading">
          <strong className="font-extrabold tracking-[-0.01em]">{props.price}</strong>
        </p>
        <BuyButton disabled={!ready}>{props.buyLabel}</BuyButton>
      </div>
    </form>
  );
}

function Declaration({ name, checked, onChange, children }: { name: string; checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 rounded-[8px] border border-[#e6e6e9] px-3 py-2.5 text-[13.5px] leading-snug text-heading transition has-[:checked]:border-[#141416]/35 has-[:checked]:bg-[#f7f7f8]">
      <input type="checkbox" name={name} value="on" checked={checked} onChange={(e) => onChange(e.target.checked)} required className="mt-px size-4 shrink-0 cursor-pointer accent-[#201613]" />
      <span>{children}</span>
    </label>
  );
}

function BuyButton({ disabled, children }: { disabled: boolean; children: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={darkButton("auth", "w-full")} disabled={disabled || pending} aria-disabled={disabled || pending}>
      {children}
    </button>
  );
}
