export type ArenaMode =
  | "FLASH_CLASH"
  | "SPRINT_DUEL"
  | "SPRINT_GRAND_PRIX"
  | "BATTLE_ROYALE";

export type ArenaMatchType = "RANKED" | "CHALLENGE" | "CUSTOM";

export type ArenaTier =
  | "FOUNDATION"
  | "BEGINNER"
  | "INTERMEDIATE"
  | "ADVANCED"
  | "EXPERT"
  | "MASTER";

export type ArenaDifficulty = "EASY" | "MEDIUM" | "HARD";

export interface ArenaSubject {
  id: string;
  name: string;
  description?: string | null;
}

export interface ArenaQueuePayload {
  subjectId: string;
  subjectName: string;
  mode: ArenaMode;
  matchType: ArenaMatchType;
  arenaTier: ArenaTier;
  difficulty?: ArenaDifficulty;
  totalQuestions: number;
  secondsPerQuestion?: number;
  topicIds?: string[];
  presetConfig?: {
    matchType: ArenaMatchType;
    arenaTier: ArenaTier;
    subjectId: string;
    subjectName: string;
    difficulty: ArenaDifficulty;
    totalQuestions: number;
    topicIds: string[];
    secondsPerQuestion?: number;
  };
}

export interface ArenaMatchPlayer {
  id: string;
  userId?: string;
  socketId?: string;
  name: string;
  score?: number;
  avatarUrl?: string;
}

export interface ArenaMatch {
  roomId: string;
  mode: ArenaMode;
  matchType?: ArenaMatchType;
  arenaTier?: ArenaTier;
  difficulty?: ArenaDifficulty;
  subjectId?: string;
  subjectName?: string;
  totalQuestions?: number;
  requestedQuestions?: number;
  fetchedQuestions?: number;
  playableQuestions?: number;
  trackLength?: number;
  availabilityNotice?: string;
  players: ArenaMatchPlayer[];
  status?: "queued" | "ready" | "active" | "completed";
}
