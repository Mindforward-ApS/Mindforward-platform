import { requestLoginCode, signInWithProvider } from "@/app/(auth)/log-ind/actions";
import Link from "next/link";
import { Notice } from "@/components/ui/primitives";
import { SubmitDark } from "./auth-buttons";

import { AuthCard } from "./auth-shell";
import { getT } from "@/server/i18n/locale";
import { format } from "@/lib/i18n/client";
import { configuredSsoProviders } from "@/server/auth/sso";

const ERRORS = { email: "invalidEmail", rate: "rateLimited", generel: "generic", udbyder: "providerUnavailable", link: "linkExpired" } as const;

// Log ind (Marco 2026-12-11), in the approved sign-up look: e-mail → a 6-digit code by mail (the family's black
// button), ELLER, Google and Microsoft, and the way to Opret konto.
const field =
  "h-[clamp(40px,6vh,56px)] w-full rounded-[8px] border border-web-line-strong bg-web-white px-4 text-[0.9375rem] text-web-ink outline-none transition placeholder:text-web-muted/70 focus:border-web-ink focus:ring-2 focus:ring-web-ink/10 aria-[invalid=true]:border-[#b42318]";
const sso =
  "flex h-[clamp(40px,6vh,56px)] w-full items-center justify-center gap-3 rounded-[8px] border border-web-line-strong bg-web-white text-[0.9375rem] font-medium text-web-ink transition hover:border-web-stage-muted/60";

// Vendor logos as static files (their brand colours stay out of the design tokens).
function BrandIcon({ name }: { name: "google" | "microsoft" }) {
  // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG from /public
  return <img src={`/brands/${name}.svg`} alt="" width={20} height={20} aria-hidden="true" className="size-5" />;
}

export async function LoginForm({ error, next }: { error?: string; next?: string }) {
  const m = await getT();
  const t = m.auth;
  const p = m.practice.login;
  const errorKey = error && error in ERRORS ? ERRORS[error as keyof typeof ERRORS] : undefined;
  // Only providers that are set up; without any, no ELLER and no buttons.
  const providers = configuredSsoProviders();
  // From an invitation or a company join link the person is often new: no "Velkommen tilbage!" (FEJLLISTE 21).
  const invited = Boolean(next && /^\/(invitation|deltag)\//.test(next));
  return (
    <AuthCard
      title={invited ? p.inviteTitle : p.title}
      lead={invited ? p.inviteLead : p.lead}
      footer={
        <>
          {p.noAccount}{" "}
          <Link href={next ? `/opret?next=${encodeURIComponent(next)}` : "/opret"} className="font-semibold text-web-ink hover:underline">
            {p.createAccount}
          </Link>
        </>
      }
    >
      {errorKey && <Notice tone="error">{t.errors[errorKey]}</Notice>}
      <form action={requestLoginCode} className="grid gap-[clamp(10px,2vh,22px)]">
        {next && <input type="hidden" name="next" value={next} />}
        <label className="grid gap-[clamp(4px,1vh,8px)]">
          <span className="text-[0.9375rem] font-medium text-web-ink">{p.email}</span>
          <input
            className={field}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={p.emailPlaceholder}
            required
            autoFocus={!errorKey}
            aria-invalid={errorKey === "invalidEmail" ? true : undefined}
          />
        </label>
        <SubmitDark>{p.sendCode}</SubmitDark>
        <p className="-mt-1 text-[0.8125rem] text-web-muted">{p.codeNote}</p>
      </form>
      {providers.length > 0 && (
        <>
          <div className="flex items-center gap-4 text-[0.8125rem] font-medium tracking-[0.08em] text-web-muted uppercase">
            <span className="h-px flex-1 bg-web-line-strong" />
            {p.or}
            <span className="h-px flex-1 bg-web-line-strong" />
          </div>
          <form action={signInWithProvider} className="grid gap-[clamp(8px,1.8vh,18px)]">
            {next && <input type="hidden" name="next" value={next} />}
            {providers.map((b) => (
              <button key={b} type="submit" name="provider" value={b} className={sso}>
                <BrandIcon name={b} />
                {format(p.continueWith, { provider: b === "google" ? "Google" : "Microsoft" })}
              </button>
            ))}
          </form>
        </>
      )}
    </AuthCard>
  );
}
