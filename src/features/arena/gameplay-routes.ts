import type { ArenaMode } from "@/src/types/arena";

const ARENA_GAMEPLAY_ROUTES: Record<ArenaMode, string> = {
  FLASH_CLASH: "/arena/game/flash-clash",
  SPRINT_DUEL: "/arena/game/sprint-duel",
  SPRINT_GRAND_PRIX: "/arena/game/sprint-grand-prix",
  BATTLE_ROYALE: "/arena/game/battle-royale",
};

export function getArenaGameplayRoute(mode: ArenaMode) {
  return ARENA_GAMEPLAY_ROUTES[mode];
}
