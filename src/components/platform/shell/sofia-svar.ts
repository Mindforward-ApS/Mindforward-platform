// Sofia's fallback answers (t.app.miwa.replies, "|"-separated keywords), used only when the AI does not answer, so the
// chat never stays silent. Given the dictionary in the learner's language (useT), so this file does not pull both
// dictionaries into the browser.
import type { Messages } from "@/lib/i18n/client";

export const answer = (q: string, t: Messages["app"]["miwa"]) => {
  const s = q.toLowerCase();
  return t.replies.find((r) => r.words.split("|").some((w) => s.includes(w)))?.text ?? t.fallback;
};
