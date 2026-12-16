"use client";

// Indstillinger › Konto › Sikkerhed › To-trinsbekræftelse (Marco 2026-12-16: "du har fjernet two factor"). A real
// authenticator-app login (TOTP): turn on → scan the QR code → type the first code → save the backup codes. Turning
// it off needs a current code. With it on, every new login asks for the code (/log-ind/to-faktor).
/* eslint-disable @next/next/no-img-element -- the QR code is a small data URL made on the server */
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { confirmTwoFactorSetup, startTwoFactorSetup, turnOffTwoFactor } from "@/app/(learner)/konto/actions";
import { useT } from "@/components/i18n/I18nProvider";

const GHOST = "inline-flex h-8 shrink-0 items-center rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3 text-[13px] font-semibold transition hover:bg-[#f7f7f8] disabled:opacity-60";
const INK = "inline-flex h-9 shrink-0 items-center rounded-[8px] bg-[var(--pf-201613)] px-3.5 text-[13px] font-semibold text-pf-white transition hover:bg-[#141416] disabled:opacity-60";
const FIELD = "h-9 w-full min-w-0 rounded-[8px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3 text-[14px] tabular-nums tracking-[0.12em] outline-none focus:border-[#141416]/35";

type Step = { k: "idle" } | { k: "setup"; qr: string; secret: string } | { k: "codes"; codes: string[] } | { k: "off" };

export function ToFaktor({ enabled }: { enabled: boolean }) {
  const t = useT().pages.settings.account.twoFactor;
  const router = useRouter();
  const [on, setOn] = useState(enabled);
  const [step, setStep] = useState<Step>({ k: "idle" });
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pending, start] = useTransition();

  const reset = () => { setStep({ k: "idle" }); setCode(""); setError(false); };
  const begin = () => start(async () => { setError(false); setCode(""); setStep({ k: "setup", ...(await startTwoFactorSetup()) }); });
  const confirm = () => start(async () => {
    const r = await confirmTwoFactorSetup(code);
    if (!r.ok) { setError(true); return; }
    setOn(true); setError(false); setCode(""); setStep({ k: "codes", codes: r.backupCodes });
  });
  const turnOff = () => start(async () => {
    const r = await turnOffTwoFactor(code);
    if (!r.ok) { setError(true); return; }
    setOn(false); reset(); router.refresh();
  });
  const copy = (codes: string[]) => {
    void navigator.clipboard?.writeText(codes.join("\n")).then(() => setCopied(true), () => setCopied(false));
  };

  const codeField = (label: string, onEnter: () => void) => (
    <label className="block min-w-0 flex-1">
      <span className="sr-only">{label}</span>
      <input value={code} placeholder="123456" onChange={(e) => { setCode(e.target.value); setError(false); }} onKeyDown={(e) => { if (e.key === "Enter") onEnter(); }}
        inputMode="text" autoComplete="one-time-code" spellCheck={false} maxLength={20} aria-invalid={error} data-testid="totp-code" className={FIELD} />
    </label>
  );

  return (
    <div className="py-2.5" data-testid="two-factor">
      <div className="flex items-center gap-3">
        <span className="min-w-0 flex-1 leading-tight">
          <b className="block text-[14px] font-semibold">{t.title}</b>
          <span className="text-[12.5px] text-heading/60" data-testid="two-factor-state">{on ? t.onHint : t.offHint}</span>
        </span>
        {step.k === "idle" && (on
          ? <button type="button" onClick={() => { setError(false); setCode(""); setStep({ k: "off" }); }} className={GHOST}>{t.turnOff}</button>
          : <button type="button" onClick={begin} disabled={pending} className={GHOST} data-testid="two-factor-on">{t.turnOn}</button>)}
      </div>

      {step.k === "setup" && (
        <div className="mt-3 flex flex-col gap-3 rounded-[10px] bg-[#f7f7f8] p-3.5 sm:flex-row">
          <img src={step.qr} alt="" width={128} height={128} className="size-32 shrink-0 self-center rounded-[6px] bg-pf-white p-1.5 sm:self-start" />
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] leading-snug text-heading/70">{t.scan}</p>
            <p className="mt-1.5 text-[12px] text-heading/60">{t.manualKey} <code className="break-all font-mono text-[12px] font-semibold text-heading" data-testid="totp-secret">{step.secret}</code></p>
            <p className="mt-2.5 text-[12.5px] font-semibold">{t.codeLabel}</p>
            <div className="mt-1 flex items-end gap-2">
              {codeField(t.codeLabel, confirm)}
              <button type="button" onClick={confirm} disabled={pending || code.trim().length < 6} data-ink className={INK} data-testid="totp-confirm">{t.confirm}</button>
            </div>
            {error && <p role="alert" className="mt-1.5 text-[12.5px] font-semibold text-[#b42318]">{t.wrong}</p>}
            <button type="button" onClick={reset} className="mt-2 text-[12.5px] font-semibold text-heading/60 hover:text-heading hover:underline">{t.cancel}</button>
          </div>
        </div>
      )}

      {step.k === "codes" && (
        <div className="mt-3 rounded-[10px] bg-[#f7f7f8] p-3.5" data-testid="backup-codes">
          <b className="block text-[13.5px]">{t.backupTitle}</b>
          <p className="mt-0.5 text-[12.5px] leading-snug text-heading/65">{t.backupBody}</p>
          <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[13px] font-semibold tabular-nums">
            {step.codes.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => copy(step.codes)} className={GHOST}>{copied ? t.copied : t.copy}</button>
            <button type="button" onClick={() => { reset(); router.refresh(); }} data-ink className={INK}>{t.done}</button>
          </div>
        </div>
      )}

      {step.k === "off" && (
        <div className="mt-3 rounded-[10px] bg-[#f7f7f8] p-3.5">
          <p className="text-[12.5px] text-heading/70">{t.offAsk}</p>
          <div className="mt-2 flex max-w-sm items-end gap-2">
            {codeField(t.offCodeLabel, turnOff)}
            <button type="button" onClick={turnOff} disabled={pending || code.trim().length < 6} data-ink className={INK} data-testid="totp-off-confirm">{t.turnOff}</button>
          </div>
          {error && <p role="alert" className="mt-1.5 text-[12.5px] font-semibold text-[#b42318]">{t.wrong}</p>}
          <button type="button" onClick={reset} className="mt-2 text-[12.5px] font-semibold text-heading/60 hover:text-heading hover:underline">{t.cancel}</button>
        </div>
      )}
    </div>
  );
}
