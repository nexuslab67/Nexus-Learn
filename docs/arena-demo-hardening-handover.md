# Codex Handover Prompt: Nexus Learn Arena Demo Hardening

You are continuing work in `C:\Users\CHIDOZIE\Desktop\Nexus Learn\Nexus Learn Frontend`, with related backend code in `C:\Users\CHIDOZIE\Desktop\Nexus Learn\nexus-learn-backend`.

Read first:
- `Memory.md`
- `docs/qa-checklist.md`
- The current migrated Arena implementation under `src/features/arena`

Do not do broad refactors, legacy cleanup, unsupported mode migration, or UI redesign. Preserve backend/socket contracts unless an audit proves the backend currently cannot support the intended behavior. Do not rename `pvp:*` events, storage keys, routes, or payload fields that existing clients rely on.

## Architecture And Migration Rules

- The app is a hybrid migration from legacy Vite/Vanilla JS to Next.js App Router.
- Migrated source of truth is `src/app`, `src/features`, `src/lib/api`, and `src/lib/socket`.
- Legacy files like `index.html`, `main.js`, `src/pages`, `src/router`, and `src/services` still exist and must not be deleted.
- Migrated Arena source of truth is `/arena`, not `/battle`.
- Old `/battle/...` routes are compatibility redirects/notices only.
- Use `SocketProvider` and hooks; never use `window.socket`.
- Always run `npm run build` after frontend code changes.

## Demo-Hardening Priority

The current priority is demo correctness and honesty:
- Keep real migrated flows working.
- Do not fake backend-backed features.
- Do not expose raw IDs in demo-facing UI when a friendly label is available.
- Keep unsupported pre-release features as honest placeholders.
- Keep changes narrow and mode-aware.

## Important Arena Routes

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

Migrated modes:
- Flash Clash
- Sprint Duel
- Sprint Grand Prix
- Battle Royale

Unsupported legacy modes:
- Buzzer
- Pass the Question
- Co-op modes

## Preserved Socket Contracts

Preserve event names:
- `pvp:joinQueue`
- `pvp:cancelQueue`
- `pvp:queueJoinedSuccess`
- `pvp:lobbyUpdate`
- `pvp:matchReady`
- `pvp:nextQuestion`
- `pvp:submitAnswer`
- `pvp:playerProgress`
- `pvp:raceComplete`
- `pvp:matchOver`
- `pvp:error`

Existing storage keys are still preserved:
- `nexus_arena_config`
- `nexus_arena_match_ready`
- `nexus_arena_match_result`

## Completed Arena Result Fixes

- `ArenaResults.tsx` caches/reads missed question details from stored result payload.
- Gameplay hooks now remember seen question text and enrich stored result payload with `missedQuestions` before navigating to `/arena/results`.
- Backend `pvp:matchOver` still only provides missed question IDs through `wrongQuestionIds`; frontend enrichment preserves text that this client actually saw.
- Correct answers are not available to the frontend because backend strips `correctAnswer` in live delivery.
- Automatic missed-question deck creation exists:
  - Deck name format: `${subjectName} ${level} missed arena questions`
  - Existing matching deck is reused by normalized name.
  - New deck includes `subjectId` when stored match data has it.
  - `saveQuestionsAsFlashcards({ deckId, questionIds, sourceType: "ARENA" })` is still the save path.
  - Repeated-save prevention keys off deck id plus sorted result question set.
- `ArenaResults.tsx` shows a `You` badge for the current user based on authenticated `user.id` matching leaderboard `userId`.
- Other result entries show real names or `Player N`; do not label all multiplayer opponents as `Opponent`.

## Other Completed Demo-Hardening Fixes

- Question option normalization handles object-based backend options.
- The long Arena config topic chip/list UI was removed from the pre-release config screen, but `topicIds` support remains in config/payload.
- Room IDs and raw player IDs were replaced with friendly labels where possible.
- Gameplay leaderboards show real names and separate `You`/`Opponent` badges.
- Flash Clash timer progress visualizes existing `timeRemaining` only.

## Fixes Made In The Most Recent Task

Frontend:
- Added `secondsPerQuestion` to Arena config state, default config, config UI, and queue payload.
- Added a small `Seconds per question` select in `BattleConfigForm.tsx`.
- Sprint hooks now merge `pvp:nextQuestion` rosters into existing player state instead of replacing the whole list.
- Shared helpers now preserve `correctAnswerCount`, attempts, `finished`, and `finishPosition`.
- Sprint tracks and leaderboards display stable finish positions such as `1st`, `2nd`, etc.
- Sprint question labels now describe the correct-answer finish target instead of showing cycling question index as `Gate X of Y`.

Backend:
- `joinQueue.ts` now includes `secondsPerQuestion` in the queue key so users with different timers do not get silently grouped into one config.
- `matchReady.ts` computes Sprint `trackLength = Math.max(1, Math.floor(fetchedQuestions / 5))`.
- `matchReady.ts` emits `fetchedQuestions` and `trackLength` for Sprint modes while keeping existing fields.
- Sprint strategy now:
  - uses a finite fetched question pool,
  - cycles questions with modulo,
  - advances progress only when the answer is correct,
  - keeps attempts separate from progress,
  - finishes when `correctAnswerCount >= trackLength`,
  - records stable `finishPosition`,
  - emits progress with `progress`, `total`, `attempts`, `finished`, and `finishPosition`.
- Final standings now preserve finish order when available.

Validation already run:
- Frontend `npm run build` passed.
- Backend `pnpm.cmd run check-types` passed.

## Correct Sprint Race Rules

- Sprint Duel and Sprint Grand Prix use a finite fetched question pool.
- `trackLength = Math.floor(fetchedQuestions.length / 5)`, minimum `1`.
- Only correct answers advance progress.
- Incorrect answers leave progress unchanged but still advance to the next attempted question.
- If the player reaches the end of the fetched pool before finishing, cycle back to the beginning of the same pool.
- Finish condition: `correctAnswerCount >= trackLength`.
- Completion order must be preserved.
- Unfinished players continue racing until the backend ends the match according to existing completion behavior.

## Backend Boundary Notes

- Selected question count is preserved through frontend config and queue payload as `totalQuestions`.
- Backend `matchReady.ts` treats that as requested fetch count, but the actual playable pool is limited by the DB query:
  - `subjectId`
  - `arenaTier` as `level`
  - `difficulty`
  - optional `topicIds`
- If only four matching questions exist, backend sends a four-question fetched pool. This is backend data supply, not frontend defaulting.
- Finite modes should display backend-authoritative `game.questions.length` if it differs from requested count.
- Sprint track length derives from fetched pool size, not requested count.
- Correct answer text is not exposed to the frontend during gameplay.

## Recently Changed Files

Frontend:
- `src/features/arena/components/ArenaResults.tsx`
- `src/features/arena/components/BattleConfigForm.tsx`
- `src/features/arena/constants.ts`
- `src/features/arena/hooks/useArenaConfig.ts`
- `src/features/arena/modes/shared/gameplay-utils.ts`
- `src/features/arena/modes/flash-clash/useFlashClashGame.ts`
- `src/features/arena/modes/sprint-duel/useSprintDuelGame.ts`
- `src/features/arena/modes/sprint-duel/SprintDuelQuestion.tsx`
- `src/features/arena/modes/sprint-duel/SprintDuelTrack.tsx`
- `src/features/arena/modes/sprint-duel/SprintDuelLeaderboard.tsx`
- `src/features/arena/modes/sprint-grand-prix/useSprintGrandPrixGame.ts`
- `src/features/arena/modes/sprint-grand-prix/SprintGrandPrixQuestion.tsx`
- `src/features/arena/modes/sprint-grand-prix/SprintGrandPrixTrack.tsx`
- `src/features/arena/modes/sprint-grand-prix/SprintGrandPrixLeaderboard.tsx`
- `src/features/arena/modes/battle-royale/useBattleRoyaleGame.ts`
- `src/features/arena/types.ts`
- `src/types/arena.ts`
- `src/types/flashcards.ts`
- `src/lib/api/flashcards.ts`

Backend:
- `src/sockets/pvpListeners/joinQueue.ts`
- `src/sockets/pvpListeners/matchReady.ts`
- `src/sockets/pvpListeners/sendNextQuestion.ts`
- `src/sockets/pvpListeners/battleModeStrategies.ts`
- `src/sockets/pvpListeners/endWholeMatch.ts`
- `src/sockets/services/handlePlayerExit.ts`
- `src/sockets/services/matchService.ts`

## Known Intentional Placeholders And Non-Demo Features

- `/settings` is read-only placeholder.
- `/forum` and chat remain disabled.
- `/privacy`, `/terms`, and `/contact` still have placeholder content.
- Library playback/progress/resource reader are not fully migrated.
- Analytics rich charts/topic mastery/AI roadmap are not migrated.
- Explore search/filter/recommendations are not migrated.
- Assessment richer recommendation flow is not migrated.
- Unsupported Arena modes must stay unavailable unless explicitly prioritized.

## Recommended Immediate Next QA Task

Run manual two-user Arena QA with real backend/socket data:
1. Configure Flash Clash with 20 questions and custom seconds-per-question; verify queued match receives the selected timer and finite mode displays backend-authoritative total.
2. Configure Sprint Duel with 20 requested questions; verify fetched pool size, track length, correct-only progress, cycling behavior, stable two-player progress, and finish positions.
3. Repeat for Sprint Grand Prix with at least three players if possible.
4. Verify Arena results still show missed question text when seen by the client, create/reuse the missed-question deck, save to flashcards once, and keep the `You` badge correct.
