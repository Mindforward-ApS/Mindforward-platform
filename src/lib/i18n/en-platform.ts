// English UI strings, same keys as ./da-platform.ts (typecheck fails on a missing or extra key).
import type { daPlatform } from "./da-platform";
import type { Widen } from "./types";
// Platform shell and the approved :3500 screens (mindforward-platform, Marco Nov 2026). Danish only.
export const enPlatform: Widen<typeof daPlatform> = {
  nav: {
    home: "Dashboard",
    explore: "Explore",
    leaderboard: "Leaderboard",
    courses: "Courses",
    sandbox: "Practice environment",
    achievements: "Achievements",
    community: "Community",
    miwa: "Ask Sofia",
    team: "My team",
    company: "Company",
    settings: "Settings",
    help: "Help",
  },
  soon: { title: "Coming soon", body: "We are building this page right now. Until then, you can continue your courses or practice in the practice environment.", back: "Go to Dashboard" },

  promo: { title: "Small steps lead to big progress", body: "10 minutes a day is enough.", cta: "Plan your week" },
  shell: {
    searchPlaceholder: "Search for courses, topics or tasks …",
    notifications: "Notifications",
    privateRole: "Personal",
  },
  demo: "Sample data",
  demoContent: "Sample content",
};
