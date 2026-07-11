import type { Socket } from "socket.io-client";
import type { ArenaMatchPlayer } from "@/src/types/arena";
import type {
  ArenaLeaderboardEntry,
  ArenaMatchResultPayload,
  ArenaMissedQuestionDetail,
} from "../../types";

export interface BasePlayerState {
  userId?: string;
  id?: string;
  socketId?: string;
  name?: string;
  score?: number;
  progress?: number;
  correctAnswerCount?: number;
  playerQuestionIndex?: number;
  attempts?: number;
  finished?: boolean;
  finishPosition?: number;
  total?: number;
  status?: string;
  lives?: number;
  livesLeft?: number;
  wrongQuestionIds?: string[];
}

export interface PlayerProgressPayload {
  userId?: string;
  playerId?: string;
  name?: string;
  socketId?: string;
  score?: number;
  progress?: number;
  attempts?: number;
  finished?: boolean;
  finishPosition?: number;
  total?: number;
  status?: string;
  livesLeft?: number;
}

type ArenaQuestionForHistory = {
  id?: string;
  text?: string;
  correctAnswer?: unknown;
};

export type ArenaQuestionHistory = Map<string, ArenaMissedQuestionDetail>;

export function rememberArenaQuestion(
  history: ArenaQuestionHistory,
  question?: ArenaQuestionForHistory | null,
) {
  if (!question?.id || !question.text?.trim()) {
    return;
  }

  const existing = history.get(question.id);
  const correctAnswer =
    typeof question.correctAnswer === "string" ? question.correctAnswer : undefined;

  history.set(question.id, {
    ...existing,
    id: question.id,
    text: question.text,
    correctAnswer: existing?.correctAnswer ?? correctAnswer,
  });
}

export function rememberArenaSelectedAnswer(
  history: ArenaQuestionHistory,
  questionId: string | undefined,
  selectedAnswer: string,
) {
  if (!questionId) {
    return;
  }

  const existing = history.get(questionId);
  history.set(questionId, {
    id: questionId,
    text: existing?.text ?? "",
    correctAnswer: existing?.correctAnswer,
    selectedAnswer,
  });
}

export function withMissedQuestionDetails(
  result: ArenaMatchResultPayload,
  history: ArenaQuestionHistory,
) {
  const missedIds = new Set([
    ...(result.wrongQuestionIds ?? []),
    ...(result.leaderboard?.flatMap((entry) => entry.wrongQuestionIds ?? []) ?? []),
  ]);

  const missedQuestions = Array.from(missedIds)
    .map((id) => history.get(id))
    .filter(
      (question): question is ArenaMissedQuestionDetail =>
        Boolean(question?.id && question.text.trim()),
    );

  return missedQuestions.length > 0
    ? {
        ...result,
        missedQuestions,
      }
    : result;
}

export function getRoomStatusLabel(roomId?: string | null) {
  return roomId ? "Room ready" : "Waiting for room";
}

export function getPlayerDisplayName(
  player: Pick<BasePlayerState, "name" | "socketId" | "userId">,
  index: number,
) {
  const name = player.name?.trim();
  if (name && name !== "Player") {
    return name;
  }

  return `Player ${index + 1}`;
}

export function getPlayerBadgeLabel(
  player: Pick<BasePlayerState, "socketId" | "userId">,
  options: {
    currentSocketId?: string | null;
    currentUserId?: string | null;
    hasCurrentPlayer?: boolean;
    totalPlayers?: number;
  } = {},
) {
  const isCurrentPlayer =
    Boolean(options.currentSocketId && player.socketId === options.currentSocketId) ||
    Boolean(options.currentUserId && player.userId === options.currentUserId);

  if (isCurrentPlayer) {
    return "You";
  }

  if (options.hasCurrentPlayer && options.totalPlayers === 2) {
    return "Opponent";
  }

  return null;
}

export function formatFinishPosition(position?: number) {
  if (!position) {
    return null;
  }

  const suffix =
    position % 100 >= 11 && position % 100 <= 13
      ? "th"
      : position % 10 === 1
        ? "st"
        : position % 10 === 2
          ? "nd"
          : position % 10 === 3
            ? "rd"
            : "th";

  return `${position}${suffix}`;
}

export function isCurrentArenaPlayer(
  player: Pick<BasePlayerState, "socketId" | "userId">,
  options: { currentSocketId?: string | null; currentUserId?: string | null },
) {
  return (
    Boolean(options.currentSocketId && player.socketId === options.currentSocketId) ||
    Boolean(options.currentUserId && player.userId === options.currentUserId)
  );
}

export function getSocketMessage(payload: unknown, fallback: string) {
  if (payload && typeof payload === "object" && "message" in payload) {
    const message = (payload as { message?: unknown }).message;
    if (typeof message === "string") {
      return message;
    }
  }

  return fallback;
}

type AnswerOptionObject = {
  id?: string;
  letter?: string;
  text?: string;
  label?: string;
  value?: string;
  isCorrect?: boolean;
};

export function normalizeAnswerOptions(
  options: string[] | Record<string, string> | AnswerOptionObject[],
) {
  if (Array.isArray(options)) {
    return options.map((option, index) => {
      if (typeof option === "string") {
        return { label: option, value: option };
      }

      const value = option.id ?? option.value ?? option.letter ?? String(index + 1);
      const text = option.text ?? option.label ?? option.letter ?? value;
      const label = option.letter ? `${option.letter}. ${text}` : text;

      return { label, value };
    });
  }

  return Object.entries(options).map(([value, label]) => ({ label, value }));
}

export function normalizeArenaPlayers(
  players?: Record<string, BasePlayerState> | ArenaMatchPlayer[],
  options: { defaultStatus?: string } = {},
) {
  if (!players) {
    return [];
  }

  if (Array.isArray(players)) {
    return players.map((player) => ({
      userId: player.userId ?? player.id,
      socketId: player.socketId,
      name: player.name,
      score: player.score ?? 0,
      progress: (player as ArenaMatchPlayer & { progress?: number }).progress,
      status: options.defaultStatus,
    }));
  }

  return Object.entries(players).map(([socketId, player]) => ({
    userId: player.userId ?? player.id ?? socketId,
    socketId,
    name: player.name,
    score: player.score ?? 0,
    progress:
      player.progress ??
      player.correctAnswerCount ??
      player.playerQuestionIndex ??
      0,
    attempts: player.attempts ?? player.playerQuestionIndex,
    total: player.total,
    status: player.status ?? options.defaultStatus,
    finished: player.finished,
    finishPosition: player.finishPosition,
    lives: player.lives ?? player.livesLeft,
    wrongQuestionIds: player.wrongQuestionIds,
  }));
}

export function sortByRacePosition(players: ArenaLeaderboardEntry[]) {
  return [...players].sort((a, b) => {
    if (a.finishPosition && b.finishPosition) {
      return a.finishPosition - b.finishPosition;
    }
    if (a.finishPosition) return -1;
    if (b.finishPosition) return 1;

    const progressDelta = Number(b.progress ?? 0) - Number(a.progress ?? 0);
    if (progressDelta !== 0) {
      return progressDelta;
    }

    return Number(b.score ?? 0) - Number(a.score ?? 0);
  });
}

export function applyPlayerProgress(
  currentPlayers: ArenaLeaderboardEntry[],
  payload: PlayerProgressPayload,
  options: { defaultStatus?: string; replaceScore?: boolean } = {},
) {
  const payloadUserId = payload.userId ?? payload.playerId;

  if (!payloadUserId) {
    return currentPlayers;
  }

  const existingPlayer = currentPlayers.find(
    (player) => player.userId === payloadUserId,
  );

  if (!existingPlayer) {
    return [
      ...currentPlayers,
      {
        userId: payloadUserId,
        name: payload.name,
        socketId: payload.socketId,
        score: payload.score,
        progress: payload.progress,
        attempts: payload.attempts,
        total: payload.total,
        status: payload.status ?? options.defaultStatus,
        finished: payload.finished,
        finishPosition: payload.finishPosition,
        lives: payload.livesLeft,
      },
    ];
  }

  return currentPlayers.map((player) =>
    player.userId === payloadUserId
      ? {
          ...player,
          name: player.name ?? payload.name,
          socketId: player.socketId ?? payload.socketId,
          score: options.replaceScore
            ? payload.score ?? player.score
            : payload.score ?? player.score,
          progress: payload.progress ?? player.progress,
          attempts: payload.attempts ?? player.attempts,
          total: payload.total ?? player.total,
          status: payload.status ?? player.status,
          finished: payload.finished ?? player.finished,
          finishPosition: payload.finishPosition ?? player.finishPosition,
          lives: payload.livesLeft ?? player.lives,
        }
      : player,
  );
}

export function mergeArenaPlayers(
  currentPlayers: ArenaLeaderboardEntry[],
  nextPlayers: ArenaLeaderboardEntry[],
) {
  if (nextPlayers.length === 0) {
    return currentPlayers;
  }

  const mergedPlayers = new Map<string, ArenaLeaderboardEntry>();

  currentPlayers.forEach((player) => {
    mergedPlayers.set(player.userId, player);
  });

  nextPlayers.forEach((nextPlayer) => {
    const currentPlayer = mergedPlayers.get(nextPlayer.userId);

    mergedPlayers.set(nextPlayer.userId, {
      ...currentPlayer,
      ...nextPlayer,
      name: nextPlayer.name ?? currentPlayer?.name,
      score: nextPlayer.score ?? currentPlayer?.score,
      progress: nextPlayer.progress ?? currentPlayer?.progress,
      attempts: nextPlayer.attempts ?? currentPlayer?.attempts,
      total: nextPlayer.total ?? currentPlayer?.total,
      status: nextPlayer.status ?? currentPlayer?.status,
      finished: nextPlayer.finished ?? currentPlayer?.finished,
      finishPosition: nextPlayer.finishPosition ?? currentPlayer?.finishPosition,
      wrongQuestionIds:
        nextPlayer.wrongQuestionIds ?? currentPlayer?.wrongQuestionIds,
    });
  });

  return Array.from(mergedPlayers.values());
}

export function canSubmitAnswer({
  currentQuestionId,
  roomId,
  socket,
  submittedOption,
}: {
  currentQuestionId?: string;
  roomId?: string;
  socket: Socket | null;
  submittedOption: string | null;
}) {
  return Boolean(socket && roomId && currentQuestionId && !submittedOption);
}

export function getResponseTime(questionStartedAt: number | null) {
  return questionStartedAt ? Date.now() - questionStartedAt : 0;
}

export function registerSocketListeners(
  socket: Socket,
  listeners: Record<string, (...args: any[]) => void>,
) {
  Object.entries(listeners).forEach(([eventName, listener]) => {
    socket.on(eventName, listener);
  });

  return () => {
    Object.entries(listeners).forEach(([eventName, listener]) => {
      socket.off(eventName, listener);
    });
  };
}
