"use client";

import { useEffect, useState } from "react";

// What Sofia knows and what the learner has made (spec 2026-12-01: UserContext, ProjectArtifact, LessonProgress).
// Design step: kept in this browser only (localStorage) until the database tables are built.

export interface Kontekst { opgaver: string[]; modtagere: string; eksempel: string; opdateret: string }
export interface Artefakt { lektion: string; titel: string; tekst: string; dato: string }
export type Status = Record<string, { gennemfoert?: boolean; loest?: boolean }>;

// Answers from the quick onboarding (example values in the preview). Lesson 1 never asks these again.
export const ONBOARDING = { rolle: "Sælger", niveau: "Begynder", maal: "Skrive hurtigere og bedre til kunder", tid: "10 minutter om dagen" };

const read = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
const write = (k: string, v: unknown) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } window.dispatchEvent(new Event("lk-store")); };
const today = () => new Date().toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" });

export const store = {
  kontekst: () => read<Kontekst | null>("lk:kontekst", null),
  saveKontekst: (k: Omit<Kontekst, "opdateret">) => write("lk:kontekst", { ...k, opdateret: today() }),
  sletKontekst: () => write("lk:kontekst", null),
  projekt: () => read<Artefakt[]>("lk:projekt", []),
  gemArtefakt: (a: Omit<Artefakt, "dato">) => write("lk:projekt", [{ ...a, dato: today() }, ...store.projekt().filter((x) => x.lektion !== a.lektion)]),
  sletArtefakt: (lektion: string) => write("lk:projekt", store.projekt().filter((x) => x.lektion !== lektion)),
  status: () => read<Status>("lk:status", {}),
  marker: (lektion: string, s: { gennemfoert?: boolean; loest?: boolean }) => { const all = store.status(); write("lk:status", { ...all, [lektion]: { ...all[lektion], ...s } }); },
};

/** Re-reads the store after hydration and whenever it changes. */
export function useStore<T>(pick: () => T, fallback: T): T {
  const [v, setV] = useState<T>(fallback);
  useEffect(() => {
    const load = () => setV(pick());
    load();
    window.addEventListener("lk-store", load);
    return () => window.removeEventListener("lk-store", load);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return v;
}

export const LEKTIONER = [
  { slug: "start", nr: 1, titel: "Fortæl Sofia om dit arbejde", min: 5, href: "/lektion/start", type: "Kontekst" },
  { slug: "kontekst", nr: 2, titel: "Giv AI'en den kontekst, den mangler", min: 8, href: "/lektion/kontekst", type: "Video · Fri opgave" },
  { slug: "vaelg", nr: 3, titel: "Vælg den bedste prompt", min: 4, href: "/lektion/vaelg", type: "Tekst · Let øvelse" },
  { slug: "format", nr: 4, titel: "Styr formatet", min: 7, href: "", type: "Kommer snart" },
] as const;
