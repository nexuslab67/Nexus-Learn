import type {
  ArenaDifficulty,
  ArenaMatchType,
  ArenaMode,
  ArenaTier,
} from "@/src/types/arena";

export const ARENA_MATCH_TYPES: Array<{
  value: ArenaMatchType;
  label: string;
  description: string;
}> = [
  {
    value: "RANKED",
    label: "Ranked",
    description: "Match into the competitive ladder once enough peers join.",
  },
  {
    value: "CHALLENGE",
    label: "Challenge",
    description: "Practice with the same pre-release matchmaking rules.",
  },
  {
    value: "CUSTOM",
    label: "Custom",
    description: "Room creation and code joins arrive in the next Arena phase.",
  },
];

export const ARENA_MODES: Array<{
  value: ArenaMode;
  label: string;
  description: string;
  icon: string;
}> = [
  {
    value: "FLASH_CLASH",
    label: "Flash Clash",
    description: "Fast head-to-head recall under pressure.",
    icon: "bolt",
  },
  {
    value: "SPRINT_DUEL",
    label: "Sprint Duel",
    description: "A focused one-on-one speed round.",
    icon: "timer",
  },
  {
    value: "SPRINT_GRAND_PRIX",
    label: "Sprint Grand Prix",
    description: "A larger timed lobby for rapid practice.",
    icon: "flag",
  },
  {
    value: "BATTLE_ROYALE",
    label: "Battle Royale",
    description: "Survive the lobby and keep your streak alive.",
    icon: "groups",
  },
];

export const ARENA_TIERS: ArenaTier[] = [
  "FOUNDATION",
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
  "EXPERT",
  "MASTER",
];

export const ARENA_DIFFICULTIES: ArenaDifficulty[] = [
  "EASY",
  "MEDIUM",
  "HARD",
];

export const DEFAULT_ARENA_CONFIG = {
  matchType: "" as const,
  mode: "" as const,
  arenaTier: "FOUNDATION" as ArenaTier,
  subjectId: "",
  subjectName: "",
  difficulty: "MEDIUM" as ArenaDifficulty,
  totalQuestions: 10,
  secondsPerQuestion: 15,
  topicIds: [] as string[],
};

export const BATTLE_ROYALE_QUESTION_POOL_SIZE = 30;

export const ARENA_MATCH_READY_KEY = "nexus_arena_match_ready";

export const ARENA_MATCH_RESULT_KEY = "nexus_arena_match_result";
