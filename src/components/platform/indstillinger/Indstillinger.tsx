"use client";

// Indstillinger (Marco 2026-11-30): the same settings as before (profile, organisation, reminders, training, subscription
// and data, legal), now in the platform look: a profile header and a tab list on the left, one section at a time on the
// right. The sections themselves are the existing, working server components passed in from the page.
import { useState, type ReactNode } from "react";
import { BellIcon, BookOpenIcon, BuildingsIcon, CreditCardIcon, PaletteIcon, ScalesIcon, UserIcon } from "@phosphor-icons/react";

export interface IndstillingerSektioner { profil: ReactNode; organisation: ReactNode; notifikationer: ReactNode; traening: ReactNode; data: ReactNode; juridisk: ReactNode }

const TABS = [
  { k: "profil", t: "Profil", Icon: UserIcon },
  { k: "organisation", t: "Organisation", Icon: BuildingsIcon },
  { k: "notifikationer", t: "Notifikationer", Icon: BellIcon },
  { k: "udseende", t: "Udseende", Icon: PaletteIcon },
  { k: "traening", t: "Træning", Icon: BookOpenIcon },
  { k: "data", t: "Abonnement og data", Icon: CreditCardIcon },
  { k: "juridisk", t: "Juridisk og privatliv", Icon: ScalesIcon },
] as const;
type Tab = (typeof TABS)[number]["k"];

function Udseende() {
  const [figs, setFigs] = useState(() => { try { return localStorage.getItem("figurer") !== "fra"; } catch { return true; } });
  const toggle = () => { const v = !figs; setFigs(v); try { localStorage.setItem("figurer", v ? "til" : "fra"); } catch {} };
  return (
    <section className="rounded-[20px] bg-pf-white p-6">
      <h2 className="text-[19px] font-bold">Udseende</h2>
      <p className="mt-1 text-[13px] text-pf-muted">Vælg, hvordan platformen ser ud for dig.</p>
      <div className="mt-5 flex items-center justify-between gap-4 rounded-[14px] bg-[var(--pf-f7f2ee)] px-4 py-3.5">
        <span className="leading-tight"><b className="block text-[14px]">Vis Sofia og Miwa</b><span className="text-[12.5px] text-pf-muted">Slå figurerne fra for et mere professionelt look. Miwa kan du stadig chatte med.</span></span>
        <button type="button" role="switch" aria-checked={figs} onClick={toggle} className={`relative h-6 w-11 shrink-0 rounded-full transition ${figs ? "bg-[var(--coral)]" : "bg-[var(--pf-ebe4e0)]"}`}>
          <span className={`absolute top-0.5 size-5 rounded-full bg-pf-white shadow transition-all ${figs ? "left-[22px]" : "left-0.5"}`} />
        </button>
      </div>
    </section>
  );
}

export function Indstillinger({ name, email, initials, role, sektioner, start }: { name: string; email: string; initials: string; role: string; sektioner: IndstillingerSektioner; start?: string }) {
  const [tab, setTab] = useState<Tab>(TABS.some((x) => x.k === start) ? (start as Tab) : "profil");
  return (
    <div className="flex flex-col gap-5 pb-4 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-0">
      <h1 className="text-[30px] font-bold tracking-[-0.02em]">Indstillinger</h1>
      <div className="grid min-h-0 flex-1 gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="flex flex-col rounded-[20px] bg-pf-white p-4">
          <div className="flex items-center gap-3 border-b border-[var(--pf-f3eeeb)] px-1 pb-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-[16px] font-semibold text-pf-white">{initials}</span>
            <span className="min-w-0 leading-tight"><b className="block truncate text-[14.5px]">{name}</b><span className="block truncate text-[12px] text-pf-muted">{email}</span><span className="mt-1 inline-block rounded-full bg-[var(--pf-f3eeeb)] px-2 py-0.5 text-[10.5px] font-semibold">{role}</span></span>
          </div>
          <nav aria-label="Indstillinger" className="mt-3 flex flex-col gap-0.5">
            {TABS.map(({ k, t, Icon }) => (
              <button key={k} type="button" onClick={() => setTab(k)} aria-current={tab === k ? "page" : undefined}
                className={`flex h-10 items-center gap-3 rounded-[10px] px-3 text-left text-[13.5px] font-medium transition ${tab === k ? "bg-[var(--coral)] text-pf-white" : "text-heading hover:bg-[var(--pf-f7f2ee)]"}`}>
                <Icon size={17} weight={tab === k ? "fill" : "regular"} />{t}
              </button>
            ))}
          </nav>
        </aside>
        {/* The section fills the rest of the page; long sections scroll inside. */}
        <div className="min-h-0 min-w-0 overflow-y-auto rounded-[20px] [&>*]:min-h-full">
          {tab === "udseende" ? <Udseende /> : sektioner[tab]}
        </div>
      </div>
    </div>
  );
}
