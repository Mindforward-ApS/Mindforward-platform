import { formatDateDa } from "@/lib/format-date";
import { defaultLocale, format, getMessages } from "@/lib/i18n";
import { previewImage } from "@/server/certificates/card-image";
import { findPublicCertificate } from "@/server/certificates/service";
import { db } from "@/server/db";

// Link preview when a holder shares their public verification page (LinkedIn, mail, chat).
// Disabled or unknown codes get the generic card, so the image never reveals more than the page itself.
// Link crawlers send no language cookie, so the card is in the default language (and reading cookies here would
// block the build).
const t = getMessages(defaultLocale).account.certificates;

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = t.imageAlt;

export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const normalized = safeDecode(code).slice(0, 32).trim().toUpperCase();
  const cert = await findPublicCertificate(db(), normalized);
  return previewImage(cert ? { holderName: cert.holderName, levelLabel: cert.levelLabel, trackName: cert.trackName, issuedLabel: format(t.issuedOn, { date: formatDateDa(cert.issuedAt) }), verificationCode: normalized } : null);
}

/** Malformed %-sequences must not 500 — treat them as an unknown code. */
function safeDecode(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return "";
  }
}
