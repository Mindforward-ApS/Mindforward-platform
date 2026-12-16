// Profile photo for a signed-in user (Marco 2026-11-30): the user's own image if they have one. The preview demo user
// ("Marco Demo", see src/server/auth/preview-access.ts) shows Marco's photo so the design can be judged with a real face.
// An uploaded photo is stored in the database as a small data URL (User.image, max ~200 KB) and served by
// /api/avatar/<userId>?v=<hash>, so pages only carry a short URL and the browser caches the picture per version.
export const PREVIEW_DEMO_EMAIL = "demo@preview.mindforward.invalid";
export const MARCO_PHOTO = "/img/profil-marco.webp";

/** Small, stable hash of the stored image (version in the URL: a new photo gets a new URL). */
function version(value: string): string {
  let h = 5381;
  for (let i = 0; i < value.length; i += 1) h = ((h << 5) + h + value.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export function avatarUrl(user: { id?: string; image?: string | null; email: string }): string | null {
  if (user.image?.startsWith("data:") && user.id) return `/api/avatar/${user.id}?v=${version(user.image)}`;
  return user.image || (user.email === PREVIEW_DEMO_EMAIL ? MARCO_PHOTO : null);
}

/** Photos served by our own API must not go through the image optimizer (it fetches without the session cookie). */
export function isApiPhoto(src: string): boolean {
  return src.startsWith("/api/");
}
