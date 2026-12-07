"use client";

import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";

/** "← Tilbage": back to where you came from (often Indstillinger), or to Indstillinger › Privatliv & data. */
export function BackLink({ label }: { label: string }) {
  const router = useRouter();
  return (
    <button type="button" onClick={() => (window.history.length > 1 ? router.back() : router.push("/konto?fane=privatliv"))} className="inline-flex items-center gap-1.5 self-start text-[13.5px] font-semibold text-[#141416] hover:underline">
      <ArrowLeftIcon size={15} weight="bold" />
      {label}
    </button>
  );
}
