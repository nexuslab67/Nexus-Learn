import type {
  ArenaDifficulty,
  ArenaMatch,
  ArenaMatchType,
  ArenaMode,
  ArenaQueuePayload,
  ArenaSubject,
  ArenaTier,
} from "@/src/types/arena";
import type { ArenaTopic } from "@/src/lib/api/arena";

export interface ArenaConfig {
  matchType: ArenaMatchType | "";
  mode: ArenaMode | "";
  arenaTier: ArenaTier;
  subjectId: string;
  subjectName: string;
  difficulty: ArenaDifficulty;
  totalQuestions: number;
  secondsPerQuestion: number;
  topicIds: string[];
}

export interface ArenaQueueState {
  status: "idle" | "joining" | "queued" | "lobby" | "ready" | "cancelled";
  message: string | null;
  error: string | null;
  lobby: ArenaLobbyUpdate | null;
  match: ArenaMatch | null;
}

export interface ArenaLobbyUpdate {
  lobbyId?: string;
  playerCount?: number;
  maxPlayers?: number;
  minPlayers?: number;
  lobbyStartedAt?: number;
  lobbyDurationMs?: number;
  matchType?: ArenaMatchType;
  mode?: ArenaMode;
  arenaTier?: ArenaTier;
  subjectId?: string;
  subjectName?: string;
  totalQuestions?: number;
  fetchedQuestions?: number;
  trackLength?: number;
}

export type ArenaConfigPayload = ArenaQueuePayload;

export interface ArenaLeaderboardEntry {
  userId: string;
  socketId?: string;
  name?: string;
  score?: number;
  teamId?: string;
  status?: string;
  progress?: number;
  attempts?: number;
  finished?: boolean;
  finishPosition?: number;
  lives?: number;
  total?: number;
  wrongQuestionIds?: string[];
}

export interface ArenaMissedQuestionDetail {
  id: string;
  text: string;
  selectedAnswer?: string;
  correctAnswer?: string;
}

export interface ArenaMatchResultPayload {
  message?: string;
  leaderboard?: ArenaLeaderboardEntry[];
  wrongQuestionIds?: string[];
  missedQuestions?: ArenaMissedQuestionDetail[];
  requestedQuestions?: number;
  fetchedQuestions?: number;
  playableQuestions?: number;
  questionsAttempted?: number;
  [key: string]: unknown;
}

export type { ArenaSubject, ArenaTopic };
