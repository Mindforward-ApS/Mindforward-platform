// The badge catalogue (seeded into `badge`, idempotent). Approved mapping 2026-12-06: our existing badges keep their
// name and hex look (Phosphor icon in HexBadge); the v1 list's new badges use the same style. Inactive badges are seeded
// so they can be switched on later by setting `active` (and adding a rule in badge-rules.ts).
// The names and descriptions here are the stored Danish values. The UI shows them in the viewer's language from
// t.app.badges[id] (src/lib/i18n/da-app.ts / en-app.ts) via badgeText() in src/components/platform/gamification/names.ts,
// so a new badge needs an entry there too.

export type BadgeTierKey = "COMMON" | "RARE";

export interface CatalogBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: BadgeTierKey;
  hidden?: boolean;
  active: boolean;
  /** New in v1 (no graphic before): Marco can deliver artwork for these. */
  isNew?: boolean;
}

export const BADGE_CATALOG: readonly CatalogBadge[] = [
  // v1 list (spec 5.3) — existing names kept where they matched.
  { id: "hej-miwa", name: "Hej Sofia", description: "Gør din profil færdig, og stil Sofia dit første spørgsmål.", icon: "HandWaving", tier: "COMMON", active: true, isNew: true },
  { id: "spoergelysten", name: "Spørgelysten", description: "Stil Sofia 10 spørgsmål.", icon: "ChatsCircle", tier: "COMMON", active: true, isNew: true },
  { id: "ren-plade", name: "Ren plade", description: "Svar rigtigt på alle quizspørgsmål i en lektion i første forsøg.", icon: "CheckCircle", tier: "COMMON", active: true, isNew: true },
  { id: "ubrudt-kaede", name: "7 dage i træk", description: "Lær noget 7 arbejdsdage i træk. Weekender bryder ikke kæden.", icon: "Fire", tier: "COMMON", active: true },
  { id: "comeback", name: "Comeback", description: "Velkommen tilbage! Gennemfør et modul efter en pause på 14 dage eller mere.", icon: "ArrowCounterClockwise", tier: "COMMON", active: true, isNew: true },
  { id: "foerste-forbindelse", name: "Første forbindelse", description: "Forbind din første connector i øvemiljøet.", icon: "Plugs", tier: "COMMON", active: true, isNew: true },
  { id: "automatoer", name: "Automatisør", description: "Byg din første automation fra start til slut i øvemiljøet.", icon: "GearSix", tier: "RARE", active: true },
  { id: "sparet-en-time", name: "Sparet en time", description: "Spar 60 minutter i alt med det, du har lært.", icon: "Hourglass", tier: "COMMON", active: true, isNew: true },
  { id: "ai-act-klar", name: "Sikker bruger", description: "Gennemfør modulet om AI-forordningen og dets quiz.", icon: "ShieldCheck", tier: "RARE", active: true },
  { id: "superbruger-claude", name: "Superbruger: Claude", description: "Gennemfør hele Claude-forløbet. Følger dit kursusbevis.", icon: "Crown", tier: "RARE", active: true, isNew: true },

  // Our existing badges that are not on the v1 list: kept active with a rule on the event engine.
  { id: "foerste-prompt", name: "Første prompt", description: "Send din første prompt i øvemiljøet.", icon: "RocketLaunch", tier: "COMMON", active: true },
  { id: "prompt-starter", name: "Prompt-starter", description: "Gennemfør din første lektion.", icon: "ChatText", tier: "COMMON", active: true },
  { id: "forloebsmester", name: "Forløbsmester", description: "Gennemfør et helt forløb.", icon: "GraduationCap", tier: "RARE", active: true },
  { id: "oevelsesmester", name: "Øvelsesmester", description: "Klar 10 øvelser.", icon: "Lightning", tier: "COMMON", active: true },
  { id: "certificeret", name: "Certificeret", description: "Få dit første kursusbevis.", icon: "SealCheck", tier: "COMMON", active: true },
  { id: "ekspert", name: "Ekspert", description: "Nå niveau 5: Superbruger.", icon: "Trophy", tier: "RARE", active: true },
  { id: "30-dage-i-traek", name: "30 dage i træk", description: "Lær noget 30 arbejdsdage i træk.", icon: "CalendarCheck", tier: "RARE", active: true },
  { id: "mailmester", name: "Mailmester", description: "Gennemfør et modul om mails.", icon: "EnvelopeSimple", tier: "COMMON", active: true },
  { id: "dataknuser", name: "Dataknuser", description: "Gennemfør et modul om data.", icon: "ChartBar", tier: "COMMON", active: true },
  { id: "researcher", name: "Researcher", description: "Gennemfør et modul om at finde information.", icon: "MagnifyingGlass", tier: "COMMON", active: true },
  { id: "moedemester", name: "Mødemester", description: "Gennemfør et modul om møder.", icon: "NotePencil", tier: "COMMON", active: true },

  // Inactive (ready for later). Top 10 and Hjælpsom kollega wait for the leaderboard/community to be switched on.
  { id: "top-10", name: "Top 10", description: "Kom i top 10 på leaderboardet.", icon: "Star", tier: "RARE", active: false },
  { id: "hjaelpsom-kollega", name: "Hjælpsom kollega", description: "Hjælp en kollega i community.", icon: "HandHeart", tier: "COMMON", active: false },
  { id: "holdaand", name: "Holdspiller", description: "Nå et fælles mål med dit hold.", icon: "UsersThree", tier: "COMMON", active: false },
  { id: "mentor", name: "Mentor", description: "Hjælp en ny kollega godt i gang.", icon: "Student", tier: "RARE", active: false },
  { id: "morgenkaffe", name: "Morgenkaffe", description: "Tag en lektion før kl. 9.", icon: "Coffee", tier: "COMMON", active: false, isNew: true },
  { id: "dybdedykker", name: "Dybdedykker", description: "Læs en lektion i den grundige version.", icon: "Waves", tier: "COMMON", active: false, isNew: true },
  { id: "playbook-i-praksis", name: "Playbook i praksis", description: "Brug en skabelon fra Playbook i dit arbejde.", icon: "Stack", tier: "COMMON", active: false, isNew: true },
  { id: "heppekor", name: "Heppekor", description: "Hep på en kollega.", icon: "Confetti", tier: "COMMON", active: false, isNew: true },
  { id: "ambassadoer", name: "Ambassadør", description: "Inviter en kollega, der gennemfører sin første lektion.", icon: "Megaphone", tier: "RARE", active: false, isNew: true },
  { id: "miwas-hemmelighed", name: "Sofias hemmelighed", description: "Det er en hemmelighed.", icon: "Sparkle", tier: "RARE", hidden: true, active: false, isNew: true },
];

/** Badges that could only be earned in the Øvemiljø (retired by Marco 14/12 2026, docs/00 § 10n). Their rules stay, but
 *  every badge query in the app filters them out, so they are neither shown nor unlocked (no reseed needed). */
export const SANDBOX_ONLY_BADGES: readonly string[] = ["foerste-forbindelse", "automatoer", "foerste-prompt"];


/** Name and description from this catalogue (the code), so a database seeded before a rename (e.g. "Hej Miwa" →
 *  "Hej Sofia", 00 § 10n) never shows the old text. Unknown ids keep the stored text. */
export function catalogText<T extends { id: string; name: string; description: string }>(b: T): T {
  const c = BADGE_CATALOG.find((x) => x.id === b.id);
  return c ? { ...b, name: c.name, description: c.description } : b;
}
