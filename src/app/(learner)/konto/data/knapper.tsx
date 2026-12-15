"use client";

import { useFormStatus } from "react-dom";
import { TrashIcon } from "@phosphor-icons/react";

// The delete button in the platform's button family (Marco 2026-12-11): white with red text, 8 px corners. Disabled
// while the form is sending, so nobody clicks twice.
export function DeleteSubmit({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} aria-disabled={pending} className="inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-[#EC333B]/35 bg-pf-white px-4 text-[13.5px] font-semibold text-[#b42318] transition hover:border-[#EC333B]/70 disabled:opacity-60">
      <TrashIcon size={15} />
      {children}
    </button>
  );
}
