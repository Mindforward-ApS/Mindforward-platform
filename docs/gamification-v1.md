# Lektionsflow v2 + gamification v1 (6. dec. 2026)

Kort kort over koden. Valg og åbne spørgsmål: `docs/OPEN-QUESTIONS.md` § "Lektionsflow v2 + gamification v1".

## Data (migration `20261206220000_gamification_v1`, kun tilføjelser)
`badge`, `user_badge`, `badge_progress`, `activity_event` (idempotent på `userId + dedupeKey`), `xp_entry` (idempotent på
`userId + sourceKey`), `learner_preference`, `mission_check_in`, `review_prompt`; `course_module.mission`,
`course_lesson_completion.firstTryAll/secondsSpent`. Alle rækker har `userId` og `organizationId` (+ tom `departmentId`).

## Motor — `src/server/gamification/`
- `config.ts` XP-kilder, niveauer (Nysgerrig → Superbruger), modul-lister for emne-badges.
- `catalog.ts` alle 31 badges (seedes af `pnpm db:seed` og `pnpm db:seed:badges`).
- `badge-rules.ts` én regel pr. aktivt badge (`badgeRules`), læser fakta via `FactSource`.
- `engine.ts` `recordEvent` → gemmer event, betaler XP, `evaluateBadges` → `{ xpGained, newLevel?, unlockedBadges }`.
- `store.ts` Prisma-lageret; testene bruger et lager i hukommelsen (`tests/unit/gamification.test.ts`).
- `missions.ts` mission-tjek-ind, timesparer, gentagelse; `sandbox-hook.ts` events fra øvemiljøet (server side).

Nyt badge = én række i `catalog.ts` + én regel i `badge-rules.ts`.

## Lektionsindhold
Valgfrit `flow` på en lektions `content` (`src/lib/schemas/course.ts`): `roleHooks`, `content` (bullets/short/long),
`audio`, `video`, `tutorLines`, `practice` (`PracticeExercise`), `quiz` (1–3). Modul: `mission` + `reviewQuestionIds`.
Lektioner uden `flow` bruger den gamle lektionsside. Eksempel: `claude-l02-01` i `content/forloeb/forloeb.json`.

## UI
- `src/components/platform/lektionsflow/` de 4 trin, missionssiden, oplæsning (`tts.ts`, `TextToSpeechProvider`).
- `src/components/platform/gamification/` klient-store, unlock-lag (toast, fuld scene, flyv til tæller),
  HUD, badgeside, tilgængelighedspanel, timesparer, gentagelseskort. Monteret i `src/app/(learner)/layout.tsx`.

## Test lokalt
- `pnpm test` (unit, inkl. alle badge-regler og idempotens).
- E2E mod en preview-server: `E2E_PREVIEW=1 E2E_BASE_URL=http://localhost:4410 pnpm exec playwright test tests/e2e/lektionsflow.spec.ts`.
- Preview-knapper (404 i produktion): `/api/dev/gamification?nulstil=1`, `?forloeb=claude`, `?gentagelse=nu`, `&til=/sti`.
