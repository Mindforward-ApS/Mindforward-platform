"use client";

// Hvilke lektioner i de nye kurser man har gennemført. I denne første udgave gemmes det i browseren (localStorage),
// så kurserne kan prøves af; det flyttes til databasen, når indholdet er godkendt.
import { useSyncExternalStore } from "react";

const KEY = "mf-kurser-v1";
const EVENT = "mf-kurser-change";
const EMPTY: readonly string[] = [];
let cache: { raw: string | null; ids: readonly string[] } = { raw: null, ids: EMPTY };

function read(): readonly string[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cache.raw) return cache.ids;
  let ids: readonly string[] = EMPTY;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) ids = parsed.filter((x): x is string => typeof x === "string");
  } catch {
    ids = EMPTY;
  }
  cache = { raw, ids };
  return ids;
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

/** Lektions-id'er, der er gennemført. Tom på serveren og før browseren har læst. */
export function useGennemfoert(): readonly string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function markerGennemfoert(id: string) {
  const ids = read();
  if (ids.includes(id)) return;
  try {
    localStorage.setItem(KEY, JSON.stringify([...ids, id]));
  } catch {
    /* privat tilstand */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** "Spring over" on a module (Marco 2026-12-11: Kom godt i gang): saved next to the finished lessons as skip:<key>. */
export function springOver(key: string) {
  markerGennemfoert(`skip:${key}`);
}
