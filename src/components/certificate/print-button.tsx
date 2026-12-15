"use client";

import { lightButton } from "@/components/ui/family";
import { Icon } from "@/components/ui/icons";

/** Opens the browser's print dialog (the certificate page has print styles). White family button. */
export function PrintButton({ children }: { children: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={lightButton("app", "shrink-0")}>
      <Icon name="file" size={15} />
      {children}
    </button>
  );
}
