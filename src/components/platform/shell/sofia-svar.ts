// Sofia's fallback answers (t.app.miwa.replies, "|"-separated keywords), used only when the AI does not answer, so the
// chat never stays silent. In the given language (Danish by default).
import { getMessages, type Locale } from "@/lib/i18n";

export const answer = (q: string, locale: Locale = "da") => {
  const t = getMessages(locale).app.miwa;
  const s = q.toLowerCase();
  return t.replies.find((r) => r.words.split("|").some((w) => s.includes(w)))?.text ?? t.fallback;
};
