// "Prøv selv" click simulations: lesson id → definition. Synced lessons (pnpm klik:sync) win over the local pilots.
import { SYNCED } from "./lessons";
import pilotChatgpt11 from "./pilot/chatgpt-1-1";
import type { Lesson } from "./types";

const PILOTS: Record<string, Lesson<object>> = { [pilotChatgpt11.id]: pilotChatgpt11 as Lesson<object> };

export function klikLesson(id: string): Lesson<object> | null {
  return SYNCED[id] ?? PILOTS[id] ?? null;
}

export type { Lesson, Step, Typing, KlikApp } from "./types";
