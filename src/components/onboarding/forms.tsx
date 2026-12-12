"use client";

import Link from "next/link";
import { useActionState, useRef, useState, type ReactNode } from "react";
import type { FormState } from "@/components/admin/action-form";
import { BrandIcon, type BrandKey } from "@/components/ui/brand-icon";
import type { Messages } from "@/lib/i18n/da";
import { b2bSeatTiers, billingRules } from "@/lib/config/plans";
import { BRANCHER, GRUNDROLLER } from "@/lib/stillinger";
import { Choice, Divider, ErrorNote, Field, fieldClass, Primary, PRIMARY_CLASS, SoftNote } from "./parts";

// The interactive onboarding steps (approved preview, Marco 11 Nov 2026). Each form posts to a server action that
// validates with Zod, saves and redirects to the next step; errors come back as i18n text.

type T = Messages["onboarding"];
type Action = (state: FormState | null, formData: FormData) => Promise<FormState>;

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));

// ── Tilmeld ───────────────────────────────────────────────────────────────

export interface SignupState {
  error?: string;
  values?: { firstName: string; lastName: string; phone: string; email: string };
}

export function SignupForm({
  t,
  kind: initialKind,
  next,
  action,
  sso,
}: {
  t: T["signup"];
  kind: "privat" | "virksomhed" | null;
  next: string | null;
  action: (state: SignupState | null, formData: FormData) => Promise<SignupState>;
  /** Google / Microsoft (posts to the log-in action, which also creates the account). */
  sso?: ReactNode;
}) {
  const [state, formAction] = useActionState(action, null);
  const [form, setForm] = useState(state?.values ?? { firstName: "", lastName: "", phone: "", email: "" });
  // Virksomhed is chosen from the start (Marco 2026-12-11); a link with ?type=privat chooses Privat.
  const [kind, setKind] = useState<"privat" | "virksomhed">(initialKind ?? "virksomhed");
  const ok = form.firstName.trim() && form.lastName.trim() && form.phone.trim() && /\S+@\S+\.\S+/.test(form.email);
  const business = kind === "virksomhed";
  const loginHref = next ? `/log-ind?next=${encodeURIComponent(next)}` : "/log-ind";
  return (
    <div className="grid gap-[clamp(10px,1.8vh,16px)]">
    <form action={formAction} className="grid gap-[clamp(10px,1.8vh,16px)]" noValidate>
      {next && <input type="hidden" name="next" value={next} />}
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      {/* Same switch as the Værktøjer bar on the dashboard (grey rail, white tile). */}
      <fieldset className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <legend className="float-left text-[0.875rem] font-medium text-web-ink">Hvem skal bruge Mindforward?</legend>
        <div className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
          {([
            ["virksomhed", "Virksomhed"],
            ["privat", "Privat"],
          ] as const).map(([v, label]) => (
            <label key={v} className={`grid h-6 cursor-pointer place-items-center rounded-[6px] px-2 text-[12px] font-semibold transition has-focus-visible:ring-2 has-focus-visible:ring-web-ink/20 ${kind === v ? "bg-web-white text-web-ink shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-web-ink/60 hover:text-web-ink"}`}>
              <input type="radio" name="kind" value={v} checked={kind === v} onChange={() => setKind(v)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-2 gap-3">
        <Field label={t.firstName} name="firstName" placeholder="Anne" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} autoComplete="given-name" required maxLength={60} />
        <Field label={t.lastName} name="lastName" placeholder="Jensen" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} autoComplete="family-name" required maxLength={60} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
      <Field label={t.phone} name="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" placeholder={t.phonePlaceholder} required maxLength={40} />
      <Field
        label={business ? t.emailVirksomhed : t.emailPrivat}
        name="email"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        autoComplete="email"
        inputMode="email"
        placeholder={business ? "anne@firma.dk" : "anne.jensen@mail.dk"}
        required
        maxLength={254}
      />
      </div>
      <Primary disabled={!ok} arrow={false}>Opret konto</Primary>
    </form>
      {sso && (
        <>
          <Divider>Eller</Divider>
          {sso}
        </>
      )}
      <p className="text-center text-[0.9375rem] text-web-body">
        {t.haveAccount}{" "}
        <Link href={loginHref} className="font-semibold text-web-ink hover:underline">
          {t.login}
        </Link>
      </p>
    </div>
  );
}

// ── Kode ──────────────────────────────────────────────────────────────────

export function CodeForm({ t, action, resend }: { t: T["code"]; action: Action; resend: Action }) {
  const [state, formAction] = useActionState(action, null);
  const [resendState, resendAction] = useActionState(resend, null);
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const code = digits.join("");

  const setAll = (next: string[]) => {
    setDigits(next);
    // Submit as soon as all six digits are there (like the preview); the hidden input carries the code.
    if (next.every(Boolean)) setTimeout(() => formRef.current?.requestSubmit(), 150);
  };
  const onChange = (k: number, raw: string) => {
    const only = raw.replace(/\D/g, "");
    if (only.length > 1) {
      // Pasted or autofilled code: spread it over the boxes.
      const next = [...digits];
      for (let i = 0; i < only.length && k + i < 6; i++) next[k + i] = only[i] ?? "";
      refs.current[Math.min(k + only.length, 5)]?.focus();
      return setAll(next);
    }
    const next = [...digits];
    next[k] = only;
    if (only && k < 5) refs.current[k + 1]?.focus();
    setAll(next);
  };

  return (
    <div className="grid gap-5">
      <form ref={formRef} action={formAction} className="grid gap-5">
        {state?.error && <ErrorNote>{state.error}</ErrorNote>}
        <input type="hidden" name="code" value={code} />
        <div className="flex justify-between gap-2">
          {digits.map((d, k) => (
            <input
              key={k}
              ref={(el) => {
                refs.current[k] = el;
              }}
              value={d}
              inputMode="numeric"
              autoComplete={k === 0 ? "one-time-code" : "off"}
              autoFocus={k === 0}
              aria-label={fill(t.digit, { n: k + 1 })}
              onChange={(e) => onChange(k, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !d && k) refs.current[k - 1]?.focus();
              }}
              className="h-[clamp(48px,6.4vh,56px)] w-full min-w-0 rounded-[8px] border border-web-line-strong bg-web-white text-center text-[1.5rem] font-semibold text-web-ink outline-none focus:border-web-ink focus:ring-2 focus:ring-web-ink/10"
            />
          ))}
        </div>
        <Primary disabled={code.length !== 6}>{t.submit}</Primary>
      </form>
      <form action={resendAction} className="text-center text-[0.8125rem] text-web-muted">
        {resendState?.ok && (
          <span role="status" className="mb-2 block">
            {resendState.ok}
          </span>
        )}
        {resendState?.error && (
          <span role="alert" className="mb-2 block text-[#b42318]">
            {resendState.error}
          </span>
        )}
        {t.noCode}{" "}
        <button type="submit" className="font-semibold text-web-ink underline">
          {t.resend}
        </button>
      </form>
    </div>
  );
}

// ── Medlemskab (privat) ──────────────────────────────────────────────────

export function MembershipForm({
  t,
  prices,
  initial,
  action,
  continueLabel,
}: {
  t: T["membership"];
  prices: { single: string; friend: string; friendEach: string; student: string };
  initial: { plan: string; friendEmail: string; studentEmail: string };
  action: Action;
  continueLabel: string;
}) {
  const [state, formAction] = useActionState(action, null);
  const [plan, setPlan] = useState(initial.plan);
  return (
    <form action={formAction} className="grid gap-3">
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      <Choice name="plan" value="SINGLE" checked={plan === "SINGLE"} onSelect={setPlan} title={t.single} sub={fill(t.perMonth, { amount: prices.single })} />
      <Choice
        name="plan"
        value="FRIEND"
        checked={plan === "FRIEND"}
        onSelect={setPlan}
        title={t.friend}
        sub={fill(t.friendSub, { amount: prices.friend })}
        badge={fill(t.friendBadge, { amount: prices.friendEach })}
      />
      {plan === "FRIEND" && <Field label={t.friendEmail} name="friendEmail" type="email" defaultValue={initial.friendEmail} placeholder={t.friendPlaceholder} required maxLength={254} />}
      <Choice name="plan" value="STUDENT" checked={plan === "STUDENT"} onSelect={setPlan} title={t.student} sub={fill(t.perMonth, { amount: prices.student })} badge={t.studentBadge} />
      {plan === "STUDENT" && (
        <div className="grid gap-2 rounded-[10px] bg-web-white p-4 ring-1 ring-web-line">
          <Field label={t.studentEmail} name="studentEmail" type="email" defaultValue={initial.studentEmail} placeholder={t.studentPlaceholder} required maxLength={254} />
          {/* TODO(onboarding): upload of a student card / proof of job seeking needs file storage (not built). */}
          <p className="text-[0.8125rem] text-web-muted">
            {t.noStudentEmail} {t.uploadSoon}
          </p>
        </div>
      )}
      <Primary disabled={!plan}>{continueLabel}</Primary>
    </form>
  );
}

// ── Om jeres virksomhed (erhverv) ────────────────────────────────────────

export function CompanyForm({
  t,
  prices,
  initial,
  action,
  continueLabel,
}: {
  t: T["company"];
  prices: { small: string; large: string };
  initial: { name: string; band: string };
  action: Action;
  continueLabel: string;
}) {
  const [state, formAction] = useActionState(action, null);
  const [name, setName] = useState(initial.name);
  // Licences (Marco 2026-12-11): 5, 10, 15, 20, 25 with volume discount, or over 25 (kontakt os). Saved as the
  // existing size band: 5 → SIZE_1_9, 10–25 → SIZE_10_PLUS, over 25 → ENTERPRISE.
  const initialSeats = initial.band === "ENTERPRISE" ? "25+" : initial.band === "SIZE_10_PLUS" ? "10" : initial.band ? "5" : "";
  const [seats, setSeats] = useState(initialSeats);
  const band = seats === "25+" ? "ENTERPRISE" : seats === "5" ? "SIZE_1_9" : seats ? "SIZE_10_PLUS" : "";
  const unit = Number(prices.small.replace(",", "."));
  const tier = b2bSeatTiers.find((x) => String(x.minSeats) === seats);
  const kr = (n: number) => new Intl.NumberFormat("da-DK", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n);
  const each = tier ? Math.round(unit * (100 - tier.discountPct)) / 100 : unit;
  return (
    <form action={formAction} className="grid gap-[clamp(12px,2.2vh,20px)]">
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      <input type="hidden" name="band" value={band} />
      <Field label={t.name} name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePlaceholder} autoComplete="organization" required maxLength={120} />
      <fieldset className="grid gap-2">
        <legend className="mb-3 text-[0.875rem] font-medium text-web-ink">Antal licenser</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {[...b2bSeatTiers.map((x) => ({ v: String(x.minSeats), label: String(x.minSeats), sub: x.discountPct ? `−${x.discountPct} %` : "Fuld pris" })), { v: "25+", label: `Over ${billingRules.b2bMaxSeats}`, sub: "Kontakt os" }].map((x) => (
            <label key={x.v} className={`grid h-[clamp(54px,7.4vh,66px)] cursor-pointer content-center justify-items-center gap-0.5 rounded-[8px] border-[1.5px] transition has-focus-visible:ring-2 has-focus-visible:ring-web-ink/20 ${seats === x.v ? "border-web-stage-muted bg-[#f4f2f1]" : "border-web-line-strong bg-web-white hover:border-web-stage-muted/50"}`}>
              <input type="radio" name="seats" value={x.v} checked={seats === x.v} onChange={() => setSeats(x.v)} className="sr-only" />
              <span className="text-[0.9375rem] font-semibold text-web-ink">{x.label}</span>
              <span className="text-[0.75rem] text-web-muted">{x.sub}</span>
            </label>
          ))}
        </div>
        <p aria-live="polite" className="mt-2 text-[0.875rem] text-web-muted">
          {seats === "25+"
            ? `Over ${billingRules.b2bMaxSeats} licenser laver vi en løsning sammen med jer. Vi kontakter jer.`
            : tier
              ? `${kr(each)} kr. pr. licens · ${kr(each * tier.minSeats)} kr. om måneden ekskl. moms`
              : `${kr(unit)} kr. pr. licens om måneden ekskl. moms. Rabat fra 10 licenser.`}
        </p>
      </fieldset>
      <Primary disabled={name.trim().length < 2 || !band}>{continueLabel}</Primary>
    </form>
  );
}

// ── Inviter dit hold (erhverv) ───────────────────────────────────────────

export function InviteForm({
  t,
  canInvite,
  dpaNotice,
  action,
  linkAction,
  skipHref,
  linkPlaceholder,
}: {
  t: T["invite"];
  canInvite: boolean;
  /** "app.mindforward.dk/deltag/…" until a link is made (the token is shown once, after "Lav et link"). */
  linkPlaceholder: string;
  dpaNotice: ReactNode;
  action: Action;
  linkAction: Action;
  skipHref: string;
}) {
  const [state, formAction] = useActionState(action, null);
  const [linkState, linkFormAction] = useActionState(linkAction, null);
  const [emails, setEmails] = useState("");
  const [copied, setCopied] = useState(false);
  const count = emails.trim() ? emails.trim().split(/[\s,;]+/).filter(Boolean).length : 0;
  const link = linkState?.detail;

  return (
    <div className="grid gap-4">
      {!canInvite && dpaNotice}
      <form action={formAction} className="grid gap-4" id="invite-form">
        {state?.error && <ErrorNote>{state.error}</ErrorNote>}
        <label className="grid gap-1.5 text-[0.875rem] font-medium text-web-ink">
          {t.emails}
          <textarea
            name="emails"
            rows={4}
            value={emails}
            onChange={(e) => setEmails(e.target.value)}
            placeholder={t.emailsPlaceholder}
            disabled={!canInvite}
            maxLength={20_000}
            className={`${fieldClass} h-auto p-4 disabled:opacity-50`}
          />
        </label>
      </form>
      <form action={linkFormAction} className="flex items-center justify-between gap-3 rounded-[10px] bg-web-white p-3 pl-4 text-[0.875rem] text-web-muted ring-1 ring-web-line">
        <span className="min-w-0 truncate" data-testid="invite-link">
          {link ?? linkState?.error ?? linkPlaceholder}
        </span>
        {link ? (
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(link).then(() => setCopied(true));
            }}
            className="shrink-0 rounded-[8px] border border-[#e6e6e9] bg-web-white px-3 py-1.5 font-semibold text-web-ink"
          >
            {copied ? t.copied : t.copyLink}
          </button>
        ) : (
          <button type="submit" disabled={!canInvite} className="shrink-0 rounded-[8px] border border-[#e6e6e9] bg-web-white px-3 py-1.5 font-semibold text-web-ink disabled:opacity-50">
            {t.makeLink}
          </button>
        )}
      </form>
      {count > 0 && canInvite ? (
        <button
          type="submit"
          form="invite-form"
          className={PRIMARY_CLASS}
        >
          {count === 1 ? t.sendOne : fill(t.send, { count })}
        </button>
      ) : (
        <Link href={skipHref} className={PRIMARY_CLASS}>
          {t.skip}
        </Link>
      )}
    </div>
  );
}

// ── Start / værktøj ──────────────────────────────────────────────────────

export function StartForm({ t, initial, action, continueLabel }: { t: T["start"]; initial: string; action: Action; continueLabel: string }) {
  const [state, formAction] = useActionState(action, null);
  const [path, setPath] = useState(initial);
  return (
    <form action={formAction} className="grid gap-3">
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      <Choice name="path" value="PLACEMENT_TEST" checked={path === "PLACEMENT_TEST"} onSelect={setPath} title={t.test} sub={t.testSub} />
      <Choice name="path" value="FROM_SCRATCH" checked={path === "FROM_SCRATCH"} onSelect={setPath} title={t.scratch} sub={t.scratchSub} />
      <Primary disabled={!path}>{continueLabel}</Primary>
    </form>
  );
}

export function ToolForm({
  t,
  tools,
  initial,
  lead,
  action,
  continueLabel,
}: {
  t: T["tool"];
  tools: { slug: BrandKey; name: string }[];
  initial: string;
  lead: string;
  action: Action;
  continueLabel: string;
}) {
  const [state, formAction] = useActionState(action, null);
  const [tool, setTool] = useState(initial);
  return (
    <form action={formAction} className="grid gap-3" aria-label={lead}>
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      {tools.map((x) => (
        <Choice
          key={x.slug}
          name="track"
          value={x.slug}
          checked={tool === x.slug}
          onSelect={setTool}
          title={x.name}
          sub={fill(t.sub, { tool: x.name })}
          icon={<BrandIcon brand={x.slug} size={36} className="rounded-[9px]" />}
          bareIcon
        />
      ))}
      <Primary disabled={!tool}>{continueLabel}</Primary>
    </form>
  );
}

// ── Tilgængelighed ───────────────────────────────────────────────────────
// Needs turn on the matching settings (they can be turned off again below); saved on the learner's preferences, the
// same ones as the accessibility panel in the platform.

const NEEDS: { key: "needDyslexia" | "needVision" | "needDeaf"; label: string; help: string; turnsOn: ("largeText" | "highContrast" | "dyslexia")[] }[] = [
  { key: "needDyslexia", label: "Ordblindhed", help: "Ordblindevenlig skrift, og alt kan læses højt.", turnsOn: ["dyslexia"] },
  { key: "needVision", label: "Synshandicap", help: "Større tekst, høj kontrast og virker med skærmlæser.", turnsOn: ["largeText", "highContrast"] },
  { key: "needDeaf", label: "Døv eller hørehæmmet", help: "Tekst i stedet for lyd.", turnsOn: [] },
];
const SETTINGS: { key: "largeText" | "highContrast" | "dyslexia" | "calm"; label: string; help: string }[] = [
  { key: "largeText", label: "Større tekst", help: "Gør tekst og knapper større." },
  { key: "highContrast", label: "Høj kontrast", help: "Tydeligere kanter og stærkere farver." },
  { key: "dyslexia", label: "Ordblindevenlig", help: "Læsevenlig skrift og mere luft." },
  { key: "calm", label: "Rolig tilstand", help: "Ingen konfetti eller bevægelse." },
];
type A11yKey = (typeof NEEDS)[number]["key"] | (typeof SETTINGS)[number]["key"];

function CheckRow({ name, checked, onChange, label, help }: { name: string; checked: boolean; onChange: (v: boolean) => void; label: string; help: string }) {
  return (
    <label className={`flex cursor-pointer items-center gap-3 rounded-[10px] border-[1.5px] px-3.5 py-[clamp(7px,1.2vh,12px)] transition has-focus-visible:ring-2 has-focus-visible:ring-web-ink/20 ${checked ? "border-web-stage-muted bg-[#f4f2f1]" : "border-web-line-strong bg-web-white hover:border-web-stage-muted/50"}`}>
      <input type="checkbox" name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only" />
      <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center rounded-[6px] border-2 ${checked ? "border-web-muted bg-web-muted text-web-white" : "border-web-line-strong"}`}>
        {checked && (
          <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M2.5 6.5l2.2 2.2 4.8-5" />
          </svg>
        )}
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block text-[0.9375rem] font-semibold text-web-ink">{label}</span>
        <span className="block text-[0.8125rem] text-web-muted">{help}</span>
      </span>
    </label>
  );
}

export function A11yForm({ initial, action }: { initial: Partial<Record<A11yKey, boolean>>; action: Action }) {
  const [state, formAction] = useActionState(action, null);
  const [v, setV] = useState<Partial<Record<A11yKey, boolean>>>(initial);
  const set = (patch: Partial<Record<A11yKey, boolean>>) => setV((x) => ({ ...x, ...patch }));
  const any = Object.values(v).some(Boolean);
  return (
    <form action={formAction} className="grid gap-[clamp(12px,2vh,20px)]">
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      <fieldset className="grid gap-[clamp(6px,1vh,8px)]">
        <legend className="mb-2 text-[0.875rem] font-medium text-web-ink">Har du noget, vi skal tage hensyn til? (valgfrit)</legend>
        {NEEDS.map((n) => (
          <CheckRow key={n.key} name={n.key} label={n.label} help={n.help} checked={Boolean(v[n.key])} onChange={(on) => set({ [n.key]: on, ...(on ? Object.fromEntries(n.turnsOn.map((k) => [k, true])) : {}) })} />
        ))}
      </fieldset>
      <fieldset className="grid gap-[clamp(6px,1vh,8px)]">
        <legend className="mb-2 text-[0.875rem] font-medium text-web-ink">Indstillinger</legend>
        <div className="grid gap-[clamp(6px,1vh,8px)] sm:grid-cols-2">
          {SETTINGS.map((x) => (
            <CheckRow key={x.key} name={x.key} label={x.label} help={x.help} checked={Boolean(v[x.key])} onChange={(on) => set({ [x.key]: on })} />
          ))}
        </div>
      </fieldset>
      <Primary>{any ? "Fortsæt" : "Fortsæt uden"}</Primary>
    </form>
  );
}

// ── Sådan lærer du bedst ─────────────────────────────────────────────────

function Tile({ name, value, checked, onSelect, title, sub }: { name: string; value: string; checked: boolean; onSelect: (v: string) => void; title: string; sub: string }) {
  return (
    <label className={`relative grid cursor-pointer content-start gap-1 rounded-[10px] border-[1.5px] p-[clamp(10px,1.8vh,16px)] transition has-focus-visible:ring-2 has-focus-visible:ring-web-ink/20 ${checked ? "border-web-stage-muted bg-[#f4f2f1]" : "border-web-line-strong bg-web-white hover:border-web-stage-muted/50"}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onSelect(value)} className="sr-only" />
      <span className="text-[1rem] font-semibold text-web-ink">{title}</span>
      <span className="text-[0.8125rem] leading-snug text-web-muted">{sub}</span>
    </label>
  );
}

export function LearnForm({ initial, action }: { initial: { format: string; depth: string }; action: Action }) {
  const [state, formAction] = useActionState(action, null);
  const [format, setFormat] = useState(initial.format);
  const [depth, setDepth] = useState(initial.depth);
  return (
    <form action={formAction} className="grid gap-[clamp(14px,2.4vh,24px)]">
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      <fieldset className="grid gap-2">
        <legend className="mb-2 text-[0.875rem] font-medium text-web-ink">Hvordan vil du helst have det forklaret?</legend>
        <div className="grid grid-cols-2 gap-[clamp(6px,1vh,10px)]">
          <Tile name="format" value="read" checked={format === "read"} onSelect={setFormat} title="Læs" sub="Tekst og billeder" />
          <Tile name="format" value="listen" checked={format === "listen"} onSelect={setFormat} title="Lyd" sub="Lyt, mens du arbejder" />
        </div>
      </fieldset>
      <fieldset className="grid gap-2">
        <legend className="mb-2 text-[0.875rem] font-medium text-web-ink">Hvor meget vil du læse ad gangen?</legend>
        <div className="grid grid-cols-3 gap-[clamp(6px,1vh,10px)]">
          <Tile name="depth" value="bullets" checked={depth === "bullets"} onSelect={setDepth} title="Punktform" sub="Kun det vigtigste" />
          <Tile name="depth" value="short" checked={depth === "short"} onSelect={setDepth} title="Kort læsning" sub="Få minutter pr. emne" />
          <Tile name="depth" value="long" checked={depth === "long"} onSelect={setDepth} title="Grundig læsning" sub="Med baggrund og eksempler" />
        </div>
      </fieldset>
      <Primary disabled={!format || !depth}>Fortsæt</Primary>
    </form>
  );
}

// ── Dit job ──────────────────────────────────────────────────────────────
// Branche first, then the 8 stillinger of that branche (or, for "Anden branche", the kind of job). It tailors the
// Playbook (prompts, skills, connectors, GitHub, YouTube, AI news) and the examples (Marco 2026-12-12).

export function JobForm({ initial, action, fra, submitLabel = "Fortsæt" }: { initial: { branche: string; stilling: string }; action: Action; fra?: string; submitLabel?: string }) {
  const [state, formAction] = useActionState(action, null);
  const [branche, setBranche] = useState(initial.branche);
  const [stilling, setStilling] = useState(initial.stilling);
  const options =
    branche === "andet"
      ? GRUNDROLLER.map((g) => ({ slug: `andet--${g.slug}`, name: g.name }))
      : (BRANCHER.find((b) => b.slug === branche)?.stillinger ?? []);
  return (
    <form action={formAction} className="grid gap-[clamp(10px,2vh,18px)]">
      {state?.error && <ErrorNote>{state.error}</ErrorNote>}
      {fra && <input type="hidden" name="fra" value={fra} />}
      <input type="hidden" name="stilling" value={stilling} />
      <label className="grid gap-[clamp(3px,0.6vh,6px)] text-[0.875rem] font-medium text-web-ink">
        Branche
        <select
          value={branche}
          onChange={(e) => {
            setBranche(e.target.value);
            setStilling("");
          }}
          className={`${fieldClass} cursor-pointer`}
        >
          <option value="" disabled>
            Vælg din branche
          </option>
          {BRANCHER.map((b) => (
            <option key={b.slug} value={b.slug}>
              {b.name}
            </option>
          ))}
          <option value="andet">Anden branche</option>
        </select>
      </label>
      {branche && (
        <fieldset className="grid gap-2">
          <legend className="mb-2 text-[0.875rem] font-medium text-web-ink">{branche === "andet" ? "Hvad arbejder du mest med?" : "Din stilling"}</legend>
          <div className={`grid gap-[clamp(6px,1vh,8px)] ${options.length > 8 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
            {options.map((o) => (
              <label key={o.slug} className={`flex cursor-pointer items-center rounded-[8px] border-[1.5px] px-3.5 font-semibold ${options.length > 8 ? "min-h-[clamp(32px,4.6vh,40px)] py-1 text-[0.8125rem]" : "min-h-[clamp(38px,5.4vh,46px)] py-2 text-[0.875rem]"} text-web-ink transition has-focus-visible:ring-2 has-focus-visible:ring-web-ink/20 ${stilling === o.slug ? "border-web-stage-muted bg-[#f4f2f1]" : "border-web-line-strong bg-web-white hover:border-web-stage-muted/50"}`}>
                <input type="radio" name="stilling-valg" value={o.slug} checked={stilling === o.slug} onChange={() => setStilling(o.slug)} className="sr-only" />
                {o.name}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <Primary disabled={!stilling}>{submitLabel}</Primary>
    </form>
  );
}

export { SoftNote };
