# Nexus Learn Next Frontend Manual QA Checklist

## 1. QA Overview

Use this checklist to manually test the migrated Next.js App Router frontend with real backend and socket data.

The app is dark-first by default. Do not look for or test a dark-mode toggle unless one is explicitly added later.

The migrated Arena source of truth is `/arena`, not the old `/battle` route family. Old `/battle/...` URLs should behave only as compatibility redirects or honest unsupported-mode notices.

The legacy Vite/Vanilla app is still present in the repo and may remain useful as behavioral reference, but it should not be the main manual QA target for the migrated experience.

## 2. Environment / Setup Checklist

- [ ] Backend API is running or the configured remote backend is reachable.
- [ ] Frontend is running with `npm run dev`.
- [ ] `NEXT_PUBLIC_API_URL` is set if the default API URL is not intended.
- [ ] `NEXT_PUBLIC_SOCKET_URL` is set if the default socket URL is not intended.
- [ ] At least one test user can log in with email or phone.
- [ ] A second test account/browser is available for Arena socket matchmaking where needed.
- [ ] Browser local storage can be cleared between auth/session tests.
- [ ] Test data exists for published courses, active subjects, topics, CBT quizzes, flashcard decks, analytics ledger entries, and Arena questions.
- [ ] Know one valid quiz ID for `/cbt`.
- [ ] Know one valid course ID for `/library/[courseId]`.
- [ ] Have at least one flashcard deck available before testing CBT/Arena missed-question saves.
- [ ] For Arena, use two browser windows, profiles, or devices when validating queue/lobby/gameplay flows that require multiple players.

## 3. Route-By-Route QA Checklist

### Auth

#### `/login`

- Verify: page renders without the main app sidebar/footer.
- Expected: email/phone segmented control works, login form accepts identifier and password, OAuth options are not shown.
- Visual checks: dark card, readable labels/placeholders/errors, selected email/phone state has strong contrast.
- Data/state checks: successful login stores the expected auth session and redirects to `/`; failed login shows readable API error.
- Notes: test both email and phone paths if accounts exist.

#### `/signup`

- Verify: page renders without the main app sidebar/footer.
- Expected: email/phone signup works with name, identifier, and password.
- Visual checks: same dark auth treatment as login; form errors remain readable.
- Data/state checks: successful signup stores the auth session and redirects to `/`; validation blocks empty identifier and short password.
- Notes: OAuth remains intentionally unavailable for pre-release.

### Dashboard / Shell

#### `/`

- Verify: dashboard loads after auth and links to CBT, Flashcards, Arena, Library, Analytics, Explore, Forum, Settings, and footer pages.
- Expected: page presents pre-release focus honestly and does not claim richer dashboard data is complete.
- Visual checks: hero/card spacing, dark surfaces, sidebar active state, footer contrast.
- Data/state checks: no migrated page should depend on legacy `window.router`.

#### Navigation / sidebar / mobile nav

- Verify: desktop sidebar expands on hover and active route highlighting is readable.
- Expected: normal app routes show shell; `/login`, `/signup`, `/cbt`, `/arena`, and `/battle` routes hide shell where intended.
- Visual checks: icon contrast, active nav contrast, mobile bottom nav labels fit.
- Data/state checks: direct URL entry and link navigation both work.

### Explore / Assessment / Profile / Placeholder Pages

#### `/explore`

- Verify: published courses and active subjects load from migrated API wrappers.
- Expected: loading, empty, and error states are readable; page remains minimal and honest about missing search/filter/ranking.
- Visual checks: stat card, course cards, subject cards, chips/tags.
- Data/state checks: counts match returned courses/subjects/topics.

#### `/assessment`

- Verify: CBT and Arena cards route to `/cbt` and `/arena`.
- Expected: page says the full legacy assessment hub is not migrated yet.
- Visual checks: cards and labels readable on dark background.
- Notes: missing recommendation flow is intentional.

#### `/profile`

- Verify: with a stored user, profile details render from the auth session.
- Expected: signed-out state explains that no stored profile was found and offers sign in.
- Visual checks: initials/avatar circle, field cards, long user ID wrapping.
- Data/state checks: name, email, phone, role, XP, and ELO match stored profile when present.

#### `/settings`

- Verify: page is read-only placeholder copy.
- Expected: no fake toggles, profile edits, or persistence controls.
- Visual checks: dashed placeholder card remains readable.

#### `/forum`

- Verify: page is read-only placeholder copy.
- Expected: forum/chat actions are unavailable until contracts are confirmed.
- Visual checks: no fake discussion list, DM UI, or live chat controls.

#### `/privacy`, `/terms`, `/contact`

- Verify: footer links route into App Router pages.
- Expected: pages clearly say final legal/support content is not ready.
- Visual checks: placeholder cards and headings readable.
- Notes: missing final content is not a functional bug during pre-release.

### Flashcards

#### `/flashcards`

- Verify: deck list loads.
- Expected: loading, empty, error, and populated states all render cleanly.
- Visual checks: create deck form, deck cards, buttons, empty state.
- Data/state checks: creating a deck calls the migrated API and updates/reloads the list.

#### `/flashcards/[deckId]`

- Verify: deck detail loads for a real deck.
- Expected: existing cards render; empty card state is clear.
- Visual checks: card list, create card form, review panel.
- Data/state checks: invalid deck ID shows a readable error/empty state.

#### Create deck / create card

- Verify: required fields prevent empty submission.
- Expected: successful create operation updates visible UI.
- Visual checks: input text, placeholders, error text, loading button state.

#### Review flow

- Verify: reveal answer, previous, and next controls work.
- Expected: card index updates and answer/question toggles reset appropriately.
- Visual checks: primary review card contrast and ghost/secondary buttons.

### CBT

#### `/cbt`

- Verify: page accepts a valid quiz ID.
- Expected: valid quiz ID starts an authenticated attempt and routes to `/cbt/[attemptId]`.
- Visual checks: input, error state, submit button loading state.
- Data/state checks: invalid/empty quiz ID shows readable error.
- Notes: raw quiz ID entry is pre-release acceptable until richer quiz discovery exists.

#### `/cbt/[attemptId]`

- Verify: active attempt loads questions.
- Expected: answer selection works and progress count updates.
- Visual checks: selected answer state, sticky submit bar, mobile spacing.
- Data/state checks: submit sends selected answers and routes to result page.

#### `/cbt/[attemptId]/result`

- Verify: result loads from API/session result data.
- Expected: score/correct/wrong summary displays accurately.
- Visual checks: summary cards, wrong-question save form, error/success text.
- Data/state checks: wrong-question IDs include result and attempt answer sources where available.

#### CBT wrong-question save flow

- Verify: enter a deck ID and save missed questions.
- Expected: success message appears and the button changes to `Saved`.
- Data/state checks: saving the same deck/result pair again is disabled; changing to another deck re-enables saving.
- Notes: requires a valid deck ID and result with wrong questions.

### Library

#### `/library`

- Verify: course list loads from `/courses`.
- Expected: published courses render with code, title, description, topics, price/free state, and enrollment action.
- Visual checks: course cards, topic chips, enrollment messages.
- Data/state checks: enrollment calls `/enrollment` and shows a clear message.

#### `/library/[courseId]`

- Verify: course detail loads syllabus and resource metadata.
- Expected: modules/resources render when returned; empty states are clear.
- Visual checks: syllabus cards, resource lock/available chips, dashed limitation card.
- Data/state checks: invalid course ID shows readable error/not-found state.
- Notes: playback, progress, continue-learning, and single-resource reader are intentionally not present.

### Analytics

#### `/analytics`

- Verify: performance summary and activity ledger load.
- Expected: streak, study time, average quiz score, XP, ELO, and ledger entries render from migrated endpoints/profile.
- Visual checks: stat cards, progress bar, ledger rows, empty state.
- Data/state checks: loading, empty, and API error states are readable.
- Notes: rich charts, topic mastery, and AI roadmap are intentionally omitted.

### Arena

#### `/arena`

- Verify: landing page links to setup and lists migrated pre-release modes.
- Expected: Flash Clash, Sprint Duel, Sprint Grand Prix, and Battle Royale are described as available.
- Visual checks: dark Arena hero, cards, custom-mode limitation copy.

#### `/arena/match-type`

- Verify: match type selection persists when continuing.
- Expected: selected card contrast is strong; disabled continue state works before selection.
- Data/state checks: custom match type explains it is not available if selected.

#### `/arena/modes`

- Verify: mode selection persists when continuing.
- Expected: only migrated pre-release modes are shown.
- Visual checks: selected mode card and icon contrast.

#### `/arena/config`

- Verify: subjects and topics load.
- Expected: one subject is required; topics are optional preferences; custom room setup is blocked honestly.
- Visual checks: selects, topic chips, disabled/error states.
- Data/state checks: queue payload preserves expected subject, mode, difficulty, tier, question count, and topic IDs.

#### `/arena/queue`

- Verify: queue joins only after socket connection and valid config.
- Expected: socket status, queue status, mode, and subject are visible.
- Visual checks: connection/error state cards.
- Data/state checks: `pvp:joinQueue` and `pvp:cancelQueue` behavior should match backend expectations.
- Notes: likely requires a second player/account to progress to lobby.

#### `/arena/lobby`

- Verify: stored match data renders after queue/match-ready event.
- Expected: available gameplay link matches stored mode.
- Visual checks: player list, mode card, fallback no-match message.
- Data/state checks: no stored match shows honest fallback rather than crashing.

#### `/arena/results`

- Verify: stored result renders leaderboard and wrong-question IDs.
- Expected: missed Arena questions can be saved to an existing deck.
- Data/state checks: repeated save to the same deck/result is disabled; changing deck re-enables.
- Notes: requires stored result and at least one flashcard deck.

#### Flash Clash

- Verify: direct route without stored match shows a readable match-unavailable state.
- Expected: with stored match/socket events, questions render, selected answers submit via `pvp:submitAnswer`, scoreboard updates, and result navigation works.
- Visual checks: timer/status cards, answer selected state, scoreboard.

#### Sprint Duel

- Verify: direct route fallback and valid stored-match gameplay.
- Expected: race track, rank, answer selection, leaderboard, and completion state render.
- Visual checks: track/player labels, selected options, status card.

#### Sprint Grand Prix

- Verify: direct route fallback and valid stored-match gameplay.
- Expected: multiplayer race track, leaderboard, current rank/status, result navigation.
- Visual checks: racer labels, track spacing, selected options.

#### Battle Royale

- Verify: direct route fallback and valid stored-match gameplay.
- Expected: alive count, elimination notices, player list, question flow, and result navigation.
- Visual checks: alive/eliminated states, status panels, answer options.

#### Old `/battle/...` compatibility routes

- Verify: `/battle`, `/battle/subject-select`, and `/battle/[subjectId]` redirect to `/arena`.
- Verify: migrated legacy game URLs redirect to the correct `/arena/game/...` route.
- Verify: unsupported modes such as Buzzer, Pass the Question, and Co-op show an unavailable notice.
- Expected: old Battle is not treated as the primary product path.

## 4. Dark-First Visual QA Checklist

- [ ] Body background remains dark across all App Router pages.
- [ ] Text has readable contrast on base surfaces, cards, headers, chips, and buttons.
- [ ] Selected states are readable for auth segmented controls, CBT answers, Arena match type, Arena mode, and topic chips.
- [ ] Disabled buttons remain readable and clearly disabled.
- [ ] Loading spinners and loading text are visible on dark surfaces.
- [ ] Error states use readable text and do not collapse into the background.
- [ ] Empty states are visually distinct from error states.
- [ ] Inputs and selects have readable labels, placeholders, typed text, focus rings, and validation errors.
- [ ] Course/topic/status chips are readable in both normal and highlighted contexts.
- [ ] Arena pages can feel more game-like, but should still look intentionally connected to the rest of the app.
- [ ] Sidebar active state is readable on desktop.
- [ ] Mobile bottom navigation labels fit and remain readable.
- [ ] Sticky CBT submit bar does not cover important content.
- [ ] Arena gameplay panels do not overlap at mobile widths.
- [ ] Long IDs, course names, user names, and question text wrap cleanly.

## 5. Known Intentional Limitations

These are not bugs during the current pre-release QA pass:

- `/settings` is placeholder/read-only because persistence contracts are not confirmed.
- `/forum` and chat are disabled until real API/socket contracts are confirmed.
- `/privacy`, `/terms`, and `/contact` contain placeholder content.
- Library playback, progress, continue-learning, and single-resource reader are not migrated.
- Analytics rich charts, topic mastery, and AI roadmap are not migrated.
- Explore search/filter/recommendations are not migrated.
- Assessment recommendation/richer hub behavior is not migrated.
- Buzzer, Pass the Question, and Co-op Arena modes are not migrated.
- Old `/battle/...` routes are compatibility surfaces only.
- Legacy Vite files remain in the repo and should not be removed until final parity is explicitly confirmed.

## 6. Bug Logging Template

Use this template for each issue found during manual QA.

```md
## Bug

- Route:
- Browser / device:
- Test account:
- Severity: blocker / high / medium / low
- Steps to reproduce:
  1.
  2.
  3.
- Expected:
- Actual:
- Data/state notes:
- Console/network notes:
- Screenshot/video:
- Regression from legacy behavior: yes / no / unknown
- Blocks legacy cleanup: yes / no / unknown
```
