"use client";

import { useActionState, useState } from "react";
import type { FormState } from "@/components/admin/action-form";
import type { Messages } from "@/lib/i18n/da";
import { Choice, ErrorNote, Field, Primary, SoftNote } from "./parts";

// Account type and the employee's name (Marco 2026-12-16: "start præcis med det, man har valgt"). Same building
// blocks as the other onboarding steps; the server actions validate and decide the one organization.

type T = Messages["onboarding"];
type Action = (state: FormState | null, formData: FormData) => Promise<FormState>;

/**
 * "Hvem skal bruge Mindforward?" — Privat or Virksomhed, plus the name when the account has none yet. `businessOnly`
 * (PRIVAT_TILMELDING off): no choice at all, the account is a company account; only the name is asked when missing.
 */
export function AccountTypeForm({ t, askName, businessOnly = false, action }: { t: T; askName: boolean; businessOnly?: boolean; action: Action }) {
  const [state, formAction] = useActionState(action, null);
  const [kind, setKind] = useState(businessOnly ? "virksomhed" : "");
  const [name, setName] = useState({ firstName: "", lastName: "" });
  const ok = Boolean(kind) && (!askName || (name.firstName.trim() && name.lastName.trim()));
  return (
    <form action={formAction} className="grid gap-3" data-testid="account-type-form">
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      {businessOnly ? (
        <input type="hidden" name="kind" value="virksomhed" />
      ) : (
        <>
          <Choice name="kind" value="privat" checked={kind === "privat"} onSelect={setKind} title={t.type.privat} sub={t.type.privatSub} />
          <Choice name="kind" value="virksomhed" checked={kind === "virksomhed"} onSelect={setKind} title={t.type.virksomhed} sub={t.type.virksomhedSub} />
        </>
      )}
      {askName && (
        <>
          {!businessOnly && <SoftNote>{t.account.typeNameNote}</SoftNote>}
          <div className="grid grid-cols-2 gap-3">
            <Field label={t.signup.firstName} name="firstName" value={name.firstName} onChange={(e) => setName({ ...name, firstName: e.target.value })} autoComplete="given-name" required maxLength={60} />
            <Field label={t.signup.lastName} name="lastName" value={name.lastName} onChange={(e) => setName({ ...name, lastName: e.target.value })} autoComplete="family-name" required maxLength={60} />
          </div>
        </>
      )}
      <Primary disabled={!ok}>{t.continue}</Primary>
    </form>
  );
}

/** Medarbejder: first and last name. */
export function NameForm({ t, initial, action }: { t: T; initial: { firstName: string; lastName: string }; action: Action }) {
  const [state, formAction] = useActionState(action, null);
  const [name, setName] = useState(initial);
  return (
    <form action={formAction} className="grid gap-[clamp(12px,2.2vh,20px)]" data-testid="name-form">
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      <div className="grid grid-cols-2 gap-3">
        <Field label={t.signup.firstName} name="firstName" value={name.firstName} onChange={(e) => setName({ ...name, firstName: e.target.value })} autoComplete="given-name" required maxLength={60} />
        <Field label={t.signup.lastName} name="lastName" value={name.lastName} onChange={(e) => setName({ ...name, lastName: e.target.value })} autoComplete="family-name" required maxLength={60} />
      </div>
      <Primary disabled={!name.firstName.trim() || !name.lastName.trim()}>{t.continue}</Primary>
    </form>
  );
}
