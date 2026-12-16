"use client";

import { useActionState } from "react";
import { ErrorNote, Field, Primary } from "@/components/onboarding/parts";

/** One field for the app code or a backup code; the server decides which it is. */
export function TwoFactorLoginForm({ action, next, label, submit, hint }: {
  action: (state: { error?: string } | null, formData: FormData) => Promise<{ error?: string }>;
  next: string | null;
  label: string;
  submit: string;
  hint: string;
}) {
  const [state, formAction] = useActionState(action, null);
  return (
    <form action={formAction} className="grid gap-5">
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      {next && <input type="hidden" name="next" value={next} />}
      <Field label={label} name="code" required autoFocus autoComplete="one-time-code" inputMode="text" spellCheck={false} maxLength={20} data-testid="totp-login-code" />
      <Primary>{submit}</Primary>
      <p className="text-[0.875rem] text-web-muted">{hint}</p>
    </form>
  );
}
