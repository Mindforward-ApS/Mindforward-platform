"use client";

// Indstillinger › Teams & organisationer for owners/admins of a company (Marco 2026-12-16: "Jeg skal jo også kunne
// invitere folk inde på Teams & organisationer"). Three plain cards: invite (the same server action as Hold › Inviter),
// pending invitations (send again / cancel) and the member list (search + role filter, built for ~400 people).
import Link from "next/link";
import { useActionState, useMemo, useState } from "react";
import { cancelInvitation, inviteMembers, resendInvitation } from "@/app/(org-admin)/virksomhed/medarbejdere/actions";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format, intlTag } from "@/lib/i18n/client";
import { checkInviteBatch, MAX_INVITES_PER_BATCH } from "@/lib/team-invite";
import type { TeamInviteView } from "@/server/orgs/team-view";

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white text-heading";
const FIELD = "w-full rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[13.5px] outline-none transition focus:border-[#141416]/35";
const GHOST = "inline-flex h-8 items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[12.5px] font-semibold transition hover:border-[#141416]/30 disabled:opacity-60";
const PILL = "rounded-[6px] bg-[#141416]/[0.06] px-2 py-0.5 text-[12px] font-semibold text-heading/70";
const JOB_ROLES = ["SALES", "HR", "FINANCE", "CUSTOMER_SERVICE", "LEADERSHIP", "OPERATIONS", "OTHER"] as const;
type Role = TeamInviteView["members"][number]["role"];

function Head({ title, lead, aside }: { title: string; lead?: string; aside?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
      <div className="min-w-0">
        <h2 className="text-[16px] font-bold">{title}</h2>
        {lead && <p className="mt-0.5 text-[13px] text-heading/60">{lead}</p>}
      </div>
      {aside}
    </div>
  );
}

export function TeamInvite({ view, billing }: { view: TeamInviteView; billing: boolean }) {
  return (
    <div className="flex flex-col gap-3" data-testid="team-invite">
      <InviteCard view={view} billing={billing} />
      <PendingCard invitations={view.invitations} />
      <MembersCard members={view.members} />
    </div>
  );
}

function InviteCard({ view, billing }: { view: TeamInviteView; billing: boolean }) {
  const all = useT();
  const t = all.pages.settings.team;
  const roles = all.account.roles;
  const { capacity } = view;
  const [raw, setRaw] = useState("");
  const [state, action, pending] = useActionState(async (prev: Awaited<ReturnType<typeof inviteMembers>> | null, fd: FormData) => {
    const r = await inviteMembers(prev, fd);
    if (r.ok) setRaw("");
    return r;
  }, null);
  const known = useMemo(
    () => ({ memberEmails: new Set(view.members.map((m) => m.email.toLowerCase())), pendingEmails: new Set(view.invitations.map((i) => i.email.toLowerCase())) }),
    [view.members, view.invitations],
  );
  const check = checkInviteBatch(raw, capacity, known);
  const n = check.emails.length;
  const warning =
    !check.ok && check.reason === "TOO_MANY" ? format(t.tooMany, { max: MAX_INVITES_PER_BATCH })
      : !check.ok && check.reason === "NOT_ENOUGH" ? format(t.notEnough, { free: capacity.free, n: check.newSeats })
        : null;
  const subscriptionLink = billing && (
    <Link href="/konto?fane=abonnement" data-testid="invite-add-licences" className="font-semibold underline underline-offset-2">{capacity.readOnly ? t.openSubscription : t.addLicences}</Link>
  );

  return (
    <section className={`${CARD} px-5 py-4`} aria-labelledby="team-invite-title" data-tour="inviter-form">
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <div className="min-w-0">
          <h2 id="team-invite-title" className="text-[16px] font-bold">{t.inviteTitle}</h2>
          <p className="mt-0.5 text-[13px] text-heading/60">{t.inviteLead}</p>
        </div>
      </div>
      <p data-testid="invite-usage" data-tour="invite-licenser" className="mt-3 text-[13px] font-semibold text-heading/70">{format(t.usage, { used: capacity.used, limit: capacity.limit })}</p>
      <span aria-hidden className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-[#141416]/[0.08]">
        <span data-ink className="block h-full rounded-full bg-[var(--pf-201613)]" style={{ width: `${capacity.limit > 0 ? Math.min(100, Math.round((capacity.used / capacity.limit) * 100)) : 100}%` }} />
      </span>

      <form action={action} className="mt-4 flex flex-col gap-3">
        <div>
          <label htmlFor="team-invite-emails" className="mb-1 block text-[13px] font-semibold">{t.emailsLabel}</label>
          <textarea id="team-invite-emails" name="emails" rows={3} value={raw} onChange={(e) => setRaw(e.target.value)} placeholder={t.emailsPlaceholder}
            className={`${FIELD} resize-y py-2 leading-relaxed placeholder:text-heading/40`} />
          {n > 0 && <p data-testid="invite-count" className="mt-1 text-[12.5px] text-heading/55">{n === 1 ? t.foundOne : format(t.foundMany, { n })}</p>}
        </div>
        <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
          <label className="block min-w-0">
            <span className="mb-1 block text-[13px] font-semibold">{t.role}</span>
            <select name="role" defaultValue="LEARNER" className={`${FIELD} h-10`}>
              <option value="LEARNER">{roles.LEARNER}</option>
              <option value="ADMIN">{roles.ADMIN}</option>
            </select>
          </label>
          <label className="block min-w-0">
            <span className="mb-1 block text-[13px] font-semibold">{t.jobRole}</span>
            <select name="jobRole" defaultValue="" className={`${FIELD} h-10`}>
              <option value="">{t.jobRoleNone}</option>
              {JOB_ROLES.map((r) => <option key={r} value={r}>{all.orgAdmin.jobRoles[r]}</option>)}
            </select>
          </label>
        </div>

        {capacity.full ? (
          // Never a dead button: when no licence is free, say why and where to add more.
          <p role="status" data-testid="invite-full" className="rounded-[8px] bg-[#141416]/[0.06] px-3.5 py-3 text-[13px] leading-relaxed">
            {capacity.readOnly ? t.readOnly : format(billing ? t.full : t.fullNoBilling, { limit: capacity.limit })}
            {subscriptionLink && <> {subscriptionLink}</>}
          </p>
        ) : (
          <div className="flex flex-wrap items-center justify-end gap-3">
            {warning && <p role="status" data-testid="invite-warning" className="mr-auto min-w-0 flex-1 text-[12.5px] font-semibold text-[#EC333B]">{warning} {check.ok || check.reason !== "NOT_ENOUGH" ? null : subscriptionLink}</p>}
            <button type="submit" disabled={pending || !check.ok} data-ink data-testid="invite-submit"
              className="inline-flex h-10 items-center rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white transition disabled:opacity-50 max-sm:w-full max-sm:justify-center" style={{ background: "var(--pf-201613)" }}>
              {pending ? t.sending : t.submit}
            </button>
          </div>
        )}
        {state?.error && <p role="alert" data-testid="invite-error" className="text-[12.5px] font-semibold text-[#EC333B]">{state.error}</p>}
        {state?.ok && <p role="status" data-testid="invite-ok" className="text-[12.5px] font-semibold text-[#2f9b67]">{state.ok}{state.detail ? ` ${state.detail}` : ""}</p>}
      </form>
    </section>
  );
}

function PendingCard({ invitations }: { invitations: TeamInviteView["invitations"] }) {
  const t = useT().pages.settings.team;
  return (
    <section className={`${CARD} px-5 py-4`} data-testid="pending-invitations" data-tour="ventende">
      <Head title={t.pendingTitle} lead={t.pendingLead} aside={invitations.length > 0 ? <span className={PILL}>{invitations.length}</span> : undefined} />
      {invitations.length === 0 ? (
        <p className="mt-3 text-[13px] text-heading/55">{t.pendingEmpty}</p>
      ) : (
        <ul className="mt-3 max-h-[320px] overflow-y-auto">
          {invitations.map((i) => <PendingRow key={i.id} inv={i} />)}
        </ul>
      )}
    </section>
  );
}

function PendingRow({ inv }: { inv: TeamInviteView["invitations"][number] }) {
  const all = useT();
  const t = all.pages.settings.team;
  const tag = intlTag(useLocale());
  const [state, resend, resending] = useActionState(resendInvitation, null);
  const [canceling, setCanceling] = useState(false);
  return (
    <li data-testid="pending-row" data-email={inv.email} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#141416]/[0.06] py-2.5 first:border-0">
      <span className="min-w-0 flex-1 leading-tight max-sm:basis-full">
        <b className="block truncate text-[14px] font-semibold">{inv.email}</b>
        <span className="text-[12.5px] text-heading/55">
          {all.account.roles[inv.role]} · {format(t.sentOn, { date: new Date(inv.sentAt).toLocaleDateString(tag, { day: "numeric", month: "short", year: "numeric" }) })}
        </span>
        {state?.ok && <span role="status" className="block text-[12px] font-semibold text-[#2f9b67]">{state.ok}</span>}
        {state?.error && <span role="alert" className="block text-[12px] font-semibold text-[#EC333B]">{state.error}</span>}
      </span>
      <span className="flex shrink-0 gap-2">
        <form action={resend}>
          <input type="hidden" name="invitationId" value={inv.id} />
          <button type="submit" disabled={resending} className={GHOST}>{t.resend}</button>
        </form>
        <form action={cancelInvitation} onSubmit={() => setCanceling(true)}>
          <input type="hidden" name="invitationId" value={inv.id} />
          <button type="submit" disabled={canceling} className={GHOST}>{t.cancel}</button>
        </form>
      </span>
    </li>
  );
}

function MembersCard({ members }: { members: TeamInviteView["members"] }) {
  const all = useT();
  const t = all.pages.settings.team;
  const roles = all.account.roles;
  const [q, setQ] = useState("");
  const [role, setRole] = useState<Role | "">("");
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return members.filter((m) => (!role || m.role === role) && (!needle || m.name.toLowerCase().includes(needle) || m.email.toLowerCase().includes(needle)));
  }, [members, q, role]);
  return (
    <section className={`${CARD} px-5 py-4`} data-testid="team-members" data-tour="medarbejdere">
      <Head title={t.membersTitle} aside={<span className={PILL}>{format(t.membersCount, { n: members.length })}</span>} />
      <div className="mt-3 flex gap-2 max-sm:flex-col">
        <label className="min-w-0 flex-1">
          <span className="sr-only">{t.search}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} className={`${FIELD} h-9 placeholder:text-heading/40`} />
        </label>
        <label className="shrink-0">
          <span className="sr-only">{t.role}</span>
          <select value={role} onChange={(e) => setRole(e.target.value as Role | "")} className={`${FIELD} h-9 w-auto pr-8 max-sm:w-full`}>
            <option value="">{t.allRoles}</option>
            <option value="OWNER">{roles.OWNER}</option>
            <option value="ADMIN">{roles.ADMIN}</option>
            <option value="LEARNER">{roles.LEARNER}</option>
          </select>
        </label>
      </div>
      {shown.length === 0 ? (
        <p className="mt-3 text-[13px] text-heading/55">{t.noMatch}</p>
      ) : (
        <ul className="mt-2 max-h-[360px] overflow-y-auto" aria-label={t.membersTitle}>
          {shown.map((m) => (
            <li key={m.id} data-testid="member-row" className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] items-center gap-3 border-t border-[#141416]/[0.06] py-2 text-[13.5px] first:border-0 max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-y-0">
              <span className="truncate font-semibold">{m.name}</span>
              <span className="truncate text-heading/60 max-sm:order-3 max-sm:col-span-2 max-sm:text-[12.5px]">{m.email}</span>
              <span className="text-[12.5px] text-heading/60">{roles[m.role]}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
