# Next.js Migration Checklist

This branch contains the initial Next.js App Router scaffold. The existing Vite app is still present and has not been deleted.

## Current Scope

- [x] Create `nextjs-migration` branch.
- [x] Add Next.js App Router project structure under `src/app`.
- [x] Copy existing global styles into `src/app/globals.css`.
- [x] Recreate the main layout shell from `index.html`.
- [x] Add placeholder pages for all current app routes.
- [x] Leave battle/game socket logic untouched.
- [x] Preserve the legacy Vite bootstrap as `src/vite-app.js` so `src/app` can be used for Next routes.

## Route Parity Checklist

- [x] `/`
- [x] `/explore`
- [x] `/library`
- [x] `/analytics`
- [x] `/assessment`
- [x] `/cbt`
- [x] `/battle`
- [x] `/battle/subject-select`
- [x] `/battle/:subjectId`
- [x] `/login`
- [x] `/signup`
- [x] `/battle/:subjectId/flash_clash`
- [x] `/battle/:subjectId/buzzer`
- [x] `/battle/:subjectId/sprint`
- [x] `/battle/:subjectId/battle_royale`
- [x] `/battle/:subjectId/pass_the_question`
- [x] `/battle/:subjectId/coop`
- [x] `/battle/:subjectId/flash_clash/queue`
- [x] `/battle/:subjectId/buzzer/queue`
- [x] `/battle/:subjectId/sprint_1v1/queue`
- [x] `/battle/:subjectId/sprint_grand_prix/lobby`
- [x] `/battle/:subjectId/battle_royale/lobby`
- [x] `/battle/:subjectId/pass_the_question/lobby`
- [x] `/battle/:subjectId/coop_2v2/lobby`
- [x] `/battle/:subjectId/coop_3v3/lobby`
- [x] `/battle/:subjectId/coop_4v4/lobby`
- [x] `/battle/:subjectId/coop_5v5/lobby`
- [x] `/battle/:subjectId/flash_clash/game`
- [x] `/battle/:subjectId/battle_royale/game`
- [x] `/battle/:subjectId/coop_2v2/game`
- [x] `/battle/:subjectId/buzzer/game`
- [x] `/battle/:subjectId/pass_the_question/game`
- [x] `/battle/:subjectId/sprint_1v1/game`
- [x] `/battle/:subjectId/sprint_grand_prix/game`
- [x] `/battle/:subjectId/flash_clash/summary`

## Next Steps

- [ ] Install Next.js, React, and React DOM dependencies.
- [ ] Decide auth strategy for App Router: temporary client gate or cookie-backed middleware.
- [ ] Convert the simple static pages to React components.
- [ ] Create typed API clients for auth and subjects.
- [ ] Add a client-only socket provider after the shell and page migration are stable.
- [ ] Migrate matchmaking and active battle pages last.
