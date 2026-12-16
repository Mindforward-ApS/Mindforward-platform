// What client components import from the i18n layer (speed, 2026-12-16). Not "@/lib/i18n": that module holds both
// dictionaries, and importing it from a client component put Danish AND English (≈380 KB) into every page's JavaScript.
// Here only Danish is bundled; English is loaded on demand by useT (src/components/i18n/I18nProvider.tsx).
export { format } from "./format";
export { defaultLocale, intlTag, isLocale, LOCALE_COOKIE, LOCALES, type Locale } from "./locale";
export { da, type Messages } from "./da";
