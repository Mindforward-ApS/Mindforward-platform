"use client";

// Hvilke lektioner i de nye kurser man har gennemført (og hvilke moduler man har sprunget over). Databasen er sandheden
// (Marco 2026-12-11); browseren har en kopi pr. bruger, så siderne svarer med det samme. FremdriftSync i rammen
// henter databasens liste ved hver sideindlæsning, og hver ny markering gemmes begge steder.
import { useEffect, useSyncExternalStore } from "react";
import { gemFremdrift } from "@/app/(learner)/fremdrift-actions";

const EVENT = "mf-kurser-change";
const EMPTY: readonly string[] = [];
let key: string | null = null;
let cache: { raw: string | null; ids: readonly string[] } = { raw: null, ids: EMPTY };

function parse(raw: string | null): readonly string[] {
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : EMPTY;
  } catch {
    return EMPTY;
  }
}

function read(): readonly string[] {
  if (!key) return EMPTY;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return cache.ids;
  }
  if (raw === cache.raw) return cache.ids;
  cache = { raw, ids: parse(raw) };
  return cache.ids;
}

function write(ids: readonly string[]) {
  if (!key) return;
  const raw = JSON.stringify(ids);
  try {
    localStorage.setItem(key, raw);
  } catch {
    /* privat tilstand: kun i hukommelsen */
  }
  cache = { raw, ids };
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

/** I rammen: databasens liste for den indloggede bruger. Fletter med browserens kopi og sender det, der mangler i
 *  databasen, op (fx markeret uden net). */
export function FremdriftSync({ userId, ids }: { userId: string; ids: string[] }) {
  useEffect(() => {
    key = `mf-kurser-v2:${userId}`;
    cache = { raw: null, ids: EMPTY };
    const local = read();
    const missing = local.filter((x) => !ids.includes(x));
    write([...new Set([...ids, ...local])]);
    if (missing.length) void gemFremdrift(missing);
  }, [userId, ids]);
  return null;
}

/** Lektions-id'er, der er gennemført. Tom på serveren og før browseren har læst. */
export function useGennemfoert(): readonly string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function markerGennemfoert(id: string) {
  const ids = read();
  if (ids.includes(id)) return;
  write([...ids, id]);
  void gemFremdrift([id]);
}

/** "Spring over" on a module (Marco 2026-12-11: Kom godt i gang): saved next to the finished lessons as skip:<key>. */
export function springOver(key: string) {
  markerGennemfoert(`skip:${key}`);
}

/** A passed exam: the server has saved it already, so only the browser copy is updated (the general save refuses exam items). */
export function markerEksamenLokalt(item: string) {
  const ids = read();
  if (!ids.includes(item)) write([...ids, item]);
}
