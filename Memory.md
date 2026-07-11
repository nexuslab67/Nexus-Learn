# Nexus Learn Frontend Memory

## Project Overview

- Nexus Learn is an educational platform.
- The frontend is being migrated from a Vanilla JS Vite SPA to a Next.js App Router + TypeScript + Tailwind CSS frontend.
- Goal: safe feature-by-feature migration, not a full redesign.
- The old Vite/Vanilla JS codebase is still present and must not be deleted until route-by-route parity is confirmed.

## Core Migration Rules

- Use `src/app` for App Router routes.
- Use `src/features/<feature>` for feature logic, components, and hooks.
- Use `src/lib/api/*` for API wrappers.
- Use `src/lib/socket/*` for migrated socket work.
- Never use `window.socket` in migrated code.
- Do not import legacy Vite pages or components into migrated App Router features.
- Preserve backend expectations, payload shapes, localStorage/sessionStorage keys, and socket event names.
- Avoid broad refactors while migration is still in progress.
- Prefer small, low-risk abstractions.
- Always run `npm run build` after implementation work.

## Current Source of Truth

- App Router + `src/features` is the source of truth for migrated frontend work.
- `/arena/...` is the source of truth for migrated Arena flow.
- Old `/battle/...` routes are compatibility routes only and should not become the main flow again.

## Confirmed Migrated / Active Pre-release Areas

### Auth

- `/login` and `/signup` migrated.
- Uses `src/features/auth` + `src/lib/api/auth.ts`.
- Email/phone auth supported.
- OAuth intentionally hidden/disabled for pre-release.

### Dashboard

- `/` exists and links into migrated pre-release flows.
- Still relatively light/static compared to legacy dashboard.

### Flashcards

- `/flashcards`
- `/flashcards/[deckId]`
- Core deck/card/review flows migrated.
- `saveQuestionsAsFlashcards()` is used by CBT/Arena result flows.

### CBT

- `/cbt`
- `/cbt/[attemptId]`
- `/cbt/[attemptId]/result`
- Core attempt + result flow migrated.

### Arena

Migrated pre-release Arena routes:

- `/arena`
- `/arena/match-type`
- `/arena/modes`
- `/arena/config`
- `/arena/queue`
- `/arena/lobby`
- `/arena/results`
- `/arena/game/flash-clash`
- `/arena/game/sprint-duel`
- `/arena/game/sprint-grand-prix`
- `/arena/game/battle-royale`

Migrated Arena modes:

- Flash Clash
- Sprint Duel
- Sprint Grand Prix
- Battle Royale

Arena rules:

- Preserve backend socket event names exactly.
- All gameplay modes emit only `pvp:submitAnswer`.
- Use shared socket provider/context; never `window.socket`.
- Use stored Arena match/result helpers and preserve storage keys.

Arena important completed work:

- SocketProvider auth freshness + cleanup improvements.
- Arena shared helpers extracted.
- `playerProgress` fixes across Sprint Duel / Sprint Grand Prix / Battle Royale.
- Stored match validation improvements.
- Mode-route match protection.
- ArenaResults -> Flashcards save flow.
- Save button disables after successful save for same deck/result pair.

### Library

- `/library` migrated from placeholder to real page.
- `/library/[courseId]` exists.
- Uses backend-backed course list/detail/syllabus/resource metadata.
- Enrollment action exists.

### Analytics

- `/analytics` migrated from placeholder to real page.
- Uses backend performance + ledger endpoints.
- Rich charting/topic mastery/roadmap still intentionally omitted.

### Explore

- `/explore` is a minimal real page.
- Uses existing APIs for published courses + active subjects.

### Assessment

- `/assessment` is a lightweight hub that routes users into real `/cbt` and `/arena` flows.

### Profile

- `/profile` is a minimal read-only real page using stored auth session data.

## Intentionally Disabled / Limited for Pre-release

### Settings

- `/settings` is intentionally pre-release copy only.
- No fake settings toggles or persistence.

### Forum / Chat

- `/forum` is intentionally disabled for pre-release.
- Do not fake discussions, DMs, or live chat unless real backend contracts are confirmed.

### Privacy / Terms / Contact

- Routes exist, but content is still placeholder/pre-release content.

### Arena Unsupported Legacy Modes

These are not migrated and should stay unavailable unless explicitly prioritized:

- Buzzer
- Pass the Question
- Co-op modes

## Battle Compatibility Rules

Old `/battle/...` App Router placeholder routes were converted into compatibility behavior.

Rules:

- Broad old battle entry routes redirect to `/arena`.
- Old migrated mode routes redirect toward the new `/arena/...` flow.
- Unsupported modes show honest unavailable copy.
- Do not rebuild the product around `/battle/...`.

## Known Still-Incomplete Areas

These are not complete enough to delete legacy Vite code:

- Library progress / continue-learning / playback / single-resource reader.
- Analytics charting / topic mastery / roadmap features.
- Explore richer discovery/search/filter/recommendations.
- Assessment richer hub/recommendation flow.
- Forum/Chat real contracts and migration.
- Settings persistence / account preferences.
- Final Privacy / Terms / Contact content.
- Unsupported old battle modes: Buzzer / Pass the Question / Co-op.

## Dark-First Visual Refactor

- Phase 1 dark-first token/shared UI/shell refactor completed.
- Phase 2 page-level dark-first pass completed for Dashboard, CBT, Flashcards, Library, Analytics, Explore, Assessment, Profile, and placeholder pages.
- Phase 3 Arena visual pass completed for Arena setup, queue, lobby, results, gameplay surfaces, and Battle compatibility notices.
- The app is dark-first by default; do not start or add a dark-mode toggle unless explicitly requested.
- Legacy Vite files are still untouched and must not be removed yet.

## Legacy Vite Coexistence Rules

The old Vite/Vanilla JS codebase still exists, including:

- `index.html`
- `main.js`
- `vite.config.js`
- `global.css`
- `src/pages`
- `src/api`
- `src/router`
- `src/services`
- `src/store`

Rules:

- Do not delete legacy Vite files until parity is explicitly confirmed.
- Do not assume placeholder Next routes mean the legacy version is no longer useful.
- Legacy files may still be needed as behavioral references.
- Before deleting any legacy code, do a route-by-route parity check.

## Current Safe Working Strategy

When asked to implement the next migration step:

1. Inspect the current App Router feature first.
2. Inspect the relevant legacy page/API only as a reference.
3. Continue the migration inside `src/app`, `src/features`, and `src/lib`.
4. Do not import legacy Vite pages directly.
5. Keep the implementation small and honest.
6. Do not fake backend functionality.
7. Run `npm run build`.

## Current Likely Next Priorities

These may change, but the likely next work areas are:

- Use `docs/qa-checklist.md` for manual browser QA of the migrated dark-first App Router experience before choosing the next coding task.
- Route-by-route parity re-check after latest migrations.
- Visual smoke check of the dark-first App Router flows in a browser.
- Analytics follow-up only if backend contracts support richer data.
- Library follow-up only if playback/progress contracts are confirmed.
- Final legacy-removal audit before deleting Vite code.
