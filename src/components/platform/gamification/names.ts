// Level titles and badge texts in the viewer's language. The server sends the Danish values (the badge table and
// LEVELS in src/server/gamification/config.ts); these look them up in the dictionary (t.app.levels / t.app.badges) by
// the Danish title or the badge id, and fall back to the given text for anything unknown.
import { getMessages, type Messages } from "@/lib/i18n";

const DA_LEVELS: readonly string[] = getMessages("da").app.levels;

export function levelName(t: Messages, title: string): string {
  const i = DA_LEVELS.indexOf(title);
  return i < 0 ? title : (t.app.levels[i as 0] ?? title);
}

type BadgeText = { name: string; description: string };

export function badgeText(t: Messages, id: string, fallback: Partial<BadgeText> = {}): BadgeText {
  const hit = (t.app.badges as Record<string, BadgeText | undefined>)[id];
  return { name: hit?.name ?? fallback.name ?? "", description: hit?.description ?? fallback.description ?? "" };
}

/** Minutes as "1 t 20 min" / "1 h 20 min". */
export function formatDuration(t: Messages, m: number, pad = false): string {
  const h = Math.floor(m / 60), r = m % 60;
  const mm = pad ? String(r).padStart(2, "0") : String(r);
  if (h === 0) return t.app.common.m.replace("{m}", String(r));
  if (!r && !pad) return t.app.common.h.replace("{h}", String(h));
  return t.app.common.hm.replace("{h}", String(h)).replace("{m}", mm);
}
