// Profile photos (Indstillinger › Konto › Profilbillede, Marco 2026-12-16: "Billedet bliver ikke gemt"). The browser
// shrinks the picture to 256 px before upload; the server accepts only small JPEG/PNG/WebP data URLs whose bytes really
// are that image type, and stores them on User.image. No external storage needed (no Blob store in this project).

export const MAX_PHOTO_BYTES = 200 * 1024;
type PhotoType = "image/webp" | "image/jpeg" | "image/png";

function sniff(bytes: Buffer): PhotoType | null {
  if (bytes.length > 12 && bytes.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  if (bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length > 8 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  return null;
}

/** Bytes + type of a stored photo, or null when it is not one of ours (e.g. an external URL from SSO). */
export function decodePhoto(value: string): { type: PhotoType; bytes: Buffer } | null {
  const m = /^data:(image\/(?:webp|jpeg|png));base64,([A-Za-z0-9+/=]+)$/.exec(value);
  if (!m) return null;
  const bytes = Buffer.from(m[2]!, "base64");
  const type = sniff(bytes);
  return type && type === m[1] && bytes.length <= MAX_PHOTO_BYTES ? { type, bytes } : null;
}

export type PhotoError = "INVALID" | "TOO_LARGE";

/** Validates an uploaded data URL; returns the value to store or why it was refused. */
export function validatePhoto(value: unknown): { ok: true; value: string } | { ok: false; error: PhotoError } {
  if (typeof value !== "string" || !value.startsWith("data:image/")) return { ok: false, error: "INVALID" };
  if (value.length > Math.ceil((MAX_PHOTO_BYTES * 4) / 3) + 64) return { ok: false, error: "TOO_LARGE" };
  return decodePhoto(value) ? { ok: true, value } : { ok: false, error: "INVALID" };
}
