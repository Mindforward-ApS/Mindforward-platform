"use client";

// "Inviter en kollega eller ven" in the sidebar (Marco 2026-12-01): opens a small dialog instead of the admin-only
// employees page. Company admins invite colleagues by email with the existing invite action; everyone can copy a
// link to Mindforward for a friend.
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { CheckIcon, CopyIcon, PaperPlaneTiltIcon, UserPlusIcon, XIcon } from "@phosphor-icons/react";
import { inviteMembers } from "@/app/(org-admin)/virksomhed/medarbejdere/actions";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const SHARE_URL = "https://mindforward.dk";

/** `trigger`: a page's own button look (e.g. Inviter on Mit hold) instead of the sidebar button. */
export function InviteButton({ isCompanyAdmin, trigger }: { isCompanyAdmin: boolean; trigger?: { className: string; style?: React.CSSProperties; label: string } }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [state, action, pending] = useActionState(inviteMembers, null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      {trigger ? (
        <button type="button" onClick={() => setOpen(true)} className={trigger.className} style={trigger.style}><UserPlusIcon size={14} />{trigger.label}</button>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-pf-white/15 text-[0.8125rem] font-bold text-pf-white/85 transition hover:border-pf-white/35 hover:text-pf-white">
          <UserPlusIcon size={16} weight="bold" />Inviter en kollega eller ven
        </button>
      )}
      {open && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-[rgba(26,15,12,.45)] p-4 backdrop-blur-[2px]" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="invite-title" onClick={(e) => e.stopPropagation()} className="w-full max-w-[460px] rounded-[10px] bg-pf-white p-6 text-heading shadow-[0_30px_80px_-30px_rgba(26,15,12,.6)]">
            <div className="flex items-start gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: ORANGE }}><UserPlusIcon size={20} weight="bold" /></span>
              <span className="min-w-0 flex-1">
                <h2 id="invite-title" className="text-[19px] font-extrabold tracking-[-0.01em]">Inviter en kollega eller ven</h2>
                <p className="mt-0.5 text-[13.5px] text-heading/60">Lær AI sammen. Det er sjovere, når I er flere.</p>
              </span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Luk" className="grid size-8 place-items-center rounded-full hover:bg-[#f4f4f5]"><XIcon size={18} /></button>
            </div>

            <section className="mt-5 rounded-[10px] border border-[var(--pf-ebe4e0)] p-4">
              <h3 className="text-[14.5px] font-bold">En kollega</h3>
              {isCompanyAdmin ? (
                <form action={action} className="mt-2">
                  <input type="hidden" name="role" value="LEARNER" />
                  <label htmlFor="invite-emails" className="sr-only">E-mails</label>
                  <textarea id="invite-emails" name="emails" rows={2} required placeholder="navn@firma.dk, navn2@firma.dk" className="w-full resize-none rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] px-3.5 py-2.5 text-[13.5px] outline-none placeholder:text-heading/45 focus:border-[#FF7A2F]" />
                  {state?.error && <p className="mt-1.5 text-[12.5px] font-semibold text-[#EC333B]">{state.error}</p>}
                  {state?.ok && <p className="mt-1.5 text-[12.5px] font-semibold text-[#2f9b67]">{state.ok}</p>}
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <Link href="/virksomhed/medarbejdere" onClick={() => setOpen(false)} className="text-[12.5px] font-semibold text-[#d9541e] hover:underline">Flere muligheder</Link>
                    <button type="submit" disabled={pending} className="inline-flex h-10 items-center gap-2 rounded-[8px] px-5 text-[13.5px] font-semibold text-pf-white disabled:opacity-60" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={16} weight="fill" />{pending ? "Sender …" : "Send invitation"}</button>
                  </div>
                </form>
              ) : (
                <p className="mt-1.5 text-[13px] leading-relaxed text-heading/65">Kolleger inviteres af jeres administrator. Bed din leder om at tilføje dem, så følger I hinanden på holdet og i communityet.</p>
              )}
            </section>

            <section className="mt-3 rounded-[10px] border border-[var(--pf-ebe4e0)] p-4">
              <h3 className="text-[14.5px] font-bold">En ven</h3>
              <p className="mt-0.5 text-[13px] text-heading/65">Del linket, så kan de selv komme i gang.</p>
              <div className="mt-3 flex items-center gap-2 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] p-1.5 pl-3.5">
                <span className="min-w-0 flex-1 truncate text-[13.5px]">{SHARE_URL.replace("https://", "")}</span>
                <button type="button" onClick={copy} className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-pf-white px-3.5 text-[13px] font-semibold shadow-[0_1px_2px_rgba(32,22,19,.08)] hover:bg-[#fff1e6]">
                  {copied ? <><CheckIcon size={15} weight="bold" className="text-[#2f9b67]" />Kopieret</> : <><CopyIcon size={15} />Kopiér link</>}
                </button>
              </div>
            </section>
          </div>
        </div>
      )}
    </>
  );
}
