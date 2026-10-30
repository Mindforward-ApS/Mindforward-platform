// The marketing website lives on its own domain (mindforward.dk, separate repo); the app (app.mindforward.dk)
// links back to it instead of keeping its own landing page. Locally NEXT_PUBLIC_SITE_URL points at the local website.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mindforward.dk").replace(/\/$/, "");
