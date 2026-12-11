"use client";

// Mit projekt og Min kontekst (spec 2026-12-01, screen 9): everything the learner has made in the course, and what
// Sofia knows about them, with edit and delete. Private to the learner.
import Link from "next/link";
import { useState } from "react";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { ONBOARDING, store, useStore, type Kontekst } from "./store";
import { BTN, CARD, GHOST, ORANGE } from "./ui";

const FIELD = "w-full rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] px-4 py-2.5 text-[14px] outline-none focus:border-[#141416]/35";

function KontekstKort() {
  const k = useStore(() => store.kontekst(), null);
  const [edit, setEdit] = useState<Kontekst | null>(null);
  const v = edit ?? k;
  return (
    <section className={`${CARD} flex flex-col p-5`}>
      <div className="flex items-center justify-between gap-3">
        <div><h2 className="text-[17px] font-bold">Min kontekst</h2><p className="mt-0.5 text-[12.5px] text-heading/55">Det Sofia ved om dig. Kun du kan se det.{k ? ` Opdateret ${k.opdateret}.` : ""}</p></div>
        {k && !edit && <button type="button" onClick={() => setEdit(k)} className="h-9 rounded-[10px] border border-[var(--pf-ebe4e0)] px-3.5 text-[13px] font-semibold hover:bg-[#f7f7f8]">Redigér</button>}
      </div>
      <dl className="mt-3 divide-y divide-[#f0f0f2] text-[14px]">
        {[["Rolle", ONBOARDING.rolle], ["Niveau", ONBOARDING.niveau], ["Mål", ONBOARDING.maal], ["Tid", ONBOARDING.tid]].map(([a, b]) => (
          <div key={a} className="grid grid-cols-[140px_1fr] gap-4 py-2.5"><dt className="text-heading/55">{a}</dt><dd className="font-semibold">{b}</dd></div>
        ))}
        {v ? (
          <>
            <div className="grid grid-cols-[140px_1fr] gap-4 py-2.5"><dt className="text-heading/55">Mine opgaver</dt><dd>{edit ? <textarea rows={3} className={FIELD} value={edit.opgaver.join("\n")} onChange={(e) => setEdit({ ...edit, opgaver: e.target.value.split("\n") })} /> : <span className="font-semibold">{v.opgaver.join(", ")}</span>}</dd></div>
            <div className="grid grid-cols-[140px_1fr] gap-4 py-2.5"><dt className="text-heading/55">Jeg skriver til</dt><dd>{edit ? <input className={FIELD} value={edit.modtagere} onChange={(e) => setEdit({ ...edit, modtagere: e.target.value })} /> : <span className="font-semibold">{v.modtagere || "–"}</span>}</dd></div>
            <div className="grid grid-cols-[140px_1fr] gap-4 py-2.5"><dt className="text-heading/55">Skriveeksempel</dt><dd>{edit ? <textarea rows={3} className={FIELD} value={edit.eksempel} onChange={(e) => setEdit({ ...edit, eksempel: e.target.value })} /> : <span className="whitespace-pre-line text-heading/80">{v.eksempel || "Ikke udfyldt"}</span>}</dd></div>
          </>
        ) : (
          <div className="py-4 text-[14px] text-heading/65">Sofia kender endnu ikke dine opgaver. <Link href="/lektion/start" className="font-semibold text-heading underline underline-offset-2 hover:no-underline">Tag lektion 1</Link></div>
        )}
      </dl>
      {edit && (
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => { store.saveKontekst({ opgaver: edit.opgaver.map((x) => x.trim()).filter(Boolean), modtagere: edit.modtagere, eksempel: edit.eksempel }); setEdit(null); }} className={BTN} style={{ background: ORANGE }}>Gem</button>
          <button type="button" onClick={() => setEdit(null)} className={GHOST}>Annullér</button>
        </div>
      )}
      {k && !edit && <button type="button" onClick={() => store.sletKontekst()} className="mt-3 self-start text-[13px] font-semibold text-heading/60 hover:underline">Slet min kontekst</button>}
    </section>
  );
}

function ProjektKort() {
  const items = useStore(() => store.projekt(), []);
  return (
    <section className={`${CARD} flex flex-col p-5`}>
      <h2 className="text-[17px] font-bold">Mit projekt</h2>
      <p className="mt-0.5 text-[12.5px] text-heading/55">Det, du har lavet i øvelserne. Sofia kan hente det ind i senere øvelser.</p>
      {items.length === 0 ? (
        <p className="mt-4 text-[14px] text-heading/65">Her kommer dit arbejde, når du har lavet din første øvelse. <Link href="/lektion/kontekst" className="font-semibold text-heading underline underline-offset-2 hover:no-underline">Gå til lektion 2</Link></p>
      ) : (
        <ul className="mt-3 divide-y divide-[#f0f0f2]">
          {items.map((a) => (
            <li key={a.lektion} className="py-3">
              <div className="flex items-baseline justify-between gap-3"><b className="text-[14.5px]">{a.titel}</b><span className="text-[12px] text-heading/50">{a.dato}</span></div>
              <p className="mt-1.5 line-clamp-4 whitespace-pre-line rounded-[10px] bg-[#f7f7f8] p-3 text-[13.5px] leading-relaxed text-heading/80">{a.tekst}</p>
              <div className="mt-2 flex gap-4 text-[13px] font-semibold">
                <button type="button" onClick={() => navigator.clipboard?.writeText(a.tekst)} className="text-heading/70 hover:underline">Kopiér</button>
                <button type="button" onClick={() => store.sletArtefakt(a.lektion)} className="text-heading/60 hover:underline">Slet</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Projekt() {
  return (
    <div className="flex flex-col gap-3.5 text-heading">
      <nav className="flex items-center gap-3 text-[14px] font-medium">
        <Link href="/lektion" className="grid size-10 place-items-center rounded-full border border-[#141416]/15 bg-pf-white hover:border-[#141416]/35" aria-label="Tilbage"><ArrowLeftIcon size={16} weight="bold" /></Link>
        <Link href="/lektion" className="hover:underline">Til kursusoverblikket</Link>
      </nav>
      <header>
        <h1 className="text-[24px] font-bold leading-tight tracking-[-0.02em]">Mit projekt og min kontekst</h1>
        <p className="mt-1 text-[13px] text-heading/55">Det er kun dig, der kan se det her. Din chef ser kun, om lektionerne er gennemført.</p>
      </header>
      <div className="grid gap-4 lg:grid-cols-2">
        <ProjektKort />
        <KontekstKort />
      </div>
    </div>
  );
}
