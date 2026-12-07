// The courses shown on the dashboard (with Marco's thumbnails), shared with the Kurser page (Marco 2026-11-30).
// Example content until real course images and data are wired in.
// `stars` = example average rating from learners (shown on the dashboard's Mine kurser cards).
// Each course opens its next lesson (/forloeb/<slug>/<nr>); lessons and quiz: src/server/courses/demo-forloeb.ts.
export const LAB_KURSER = ([
  { slug: "byg-en-app", t: "Byg en app med Claude", d: "Byg din første app helt uden kode.", img: "/img/kort-app.webp", done: 3, total: 8, min: 40, stars: 4.9 },
  { slug: "ai-automation", t: "Din første AI-automation", d: "Lad AI tage de gentagne opgaver for dig.", img: "/img/kort-automation.webp", done: 0, total: 6, min: 50, stars: 4.8 },
  { slug: "rediger-video", t: "Rediger video med Claude Code", d: "Klip og rediger video med AI som hjælper.", img: "/img/kort-video.webp", done: 0, total: 5, min: 45, stars: 4.7 },
  // Three more Claude courses (Marco 2026-11-30); no pictures yet, they get a soft Claude tile until he sends some.
  { slug: "bedre-mails", t: "Skriv bedre mails med Claude", d: "Svar hurtigere og hold din egen tone.", img: "/img/kort-mails.webp", done: 0, total: 6, min: 35, stars: 4.8 },
  { slug: "analyser-data", t: "Analysér data med Claude", d: "Stil spørgsmål til dine tal i almindeligt sprog.", img: "/img/kort-data.webp", done: 0, total: 7, min: 55, stars: 4.6 },
  { slug: "claude-projects", t: "Claude Projects: din egen assistent", d: "Saml dine filer og instrukser ét sted.", img: "/img/kort-projects.webp", done: 0, total: 5, min: 40, stars: 4.7 },
] as const).map((k, i, all) => ({
  ...k,
  // Each course opens when the one before it is finished (Marco 2026-12-01: "de andre kurser er låst ind til det første er klaret").
  locked: i > 0 && all[i - 1].done < all[i - 1].total,
  href: `/forloeb/${k.slug}/${Math.min(k.done + 1, k.total)}`,
}));
export const lockedBy = (slug: string) => { const i = LAB_KURSER.findIndex((k) => k.slug === slug); return i > 0 && LAB_KURSER[i].locked ? LAB_KURSER[i - 1] : undefined; };
