// Profile photo for a signed-in user (Marco 2026-11-30): the user's own image if they have one. The preview demo user
// ("Marco Demo", see src/server/auth/preview-access.ts) shows Marco's photo so the design can be judged with a real face.
export const PREVIEW_DEMO_EMAIL = "demo@preview.mindforward.invalid";
export const MARCO_PHOTO = "/img/profil-marco.webp";

export function avatarUrl(user: { image?: string | null; email: string }): string | null {
  return user.image || (user.email === PREVIEW_DEMO_EMAIL ? MARCO_PHOTO : null);
}
