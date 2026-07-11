"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSocket } from "@/src/lib/socket/useSocket";
import type { ArenaMatchPlayer } from "@/src/types/arena";
import type { ArenaLeaderboardEntry, ArenaMatchResultPayload } from "../../types";
import {
  applyPlayerProgress,
  canSubmitAnswer,
  getResponseTime,
  getSocketMessage,
  normalizeArenaPlayers,
  rememberArenaQuestion,
  rememberArenaSelectedAnswer,
  type PlayerProgressPayload,
  registerSocketListeners,
  withMissedQuestionDetails,
  type ArenaQuestionHistory,
} from "../shared/gameplay-utils";
import { useArenaResultNavigation } from "../shared/useArenaResultNavigation";
import { useStoredArenaMatch } from "../shared/useStoredArenaMatch";

export interface BattleRoyaleQuestionPayload {
  roomId: string;
  currentQuestionIndex: number;
  totalQuestions: number;
  question: {
    id: string;
    battleQuestionId?: string;
    text: string;
    options: string[] | Record<string, string>;
  };
  players?: Record<string, BattleRoyalePlayerState> | ArenaMatchPlayer[];
  presetConfig?: {
    lives?: number;
    secondsPerQuestion?: number;
  };
}

export interface BattleRoyalePlayerState {
  userId?: string;
  id?: string;
  name?: string;
  score?: number;
  progress?: number;
  status?: string;
  lives?: number;
  livesLeft?: number;
  wrongQuestionIds?: string[];
}

interface PlayerEliminatedPayload {
  userId?: string;
  name?: string;
  message?: string;
  status?: string;
  livesLeft?: number;
}

function sortPlayers(players: ArenaLeaderboardEntry[]) {
  return [...players].sort((a, b) => {
    const aliveDelta =
      Number(b.status !== "ELIMINATED") - Number(a.status !== "ELIMINATED");
    if (aliveDelta !== 0) {
      return aliveDelta;
    }

    return Number(b.score ?? 0) - Number(a.score ?? 0);
  });
}

export function useBattleRoyaleGame() {
  const match = useStoredArenaMatch("BATTLE_ROYALE");
  const navigateToResults = useArenaResultNavigation();
  const { connect, connectionError, isConnected, socket } = useSocket();
  const [currentQuestion, setCurrentQuestion] =
    useState<BattleRoyaleQuestionPayload | null>(null);
  const [players, setPlayers] = useState<ArenaLeaderboardEntry[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submittedOption, setSubmittedOption] = useState<string | null>(null);
  const [questionStartedAt, setQuestionStartedAt] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState(
    "Waiting for Battle Royale start...",
  );
  const [eliminationNotices, setEliminationNotices] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const questionHistoryRef = useRef<ArenaQuestionHistory>(new Map());

  useEffect(() => {
    connect();
  }, [connect]);

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    const handleNextQuestion = (payload: BattleRoyaleQuestionPayload) => {
      rememberArenaQuestion(questionHistoryRef.current, payload.question);
      setCurrentQuestion(payload);
      setPlayers((currentPlayers) => {
        const nextPlayers = normalizeArenaPlayers(payload.players, {
          defaultStatus: "ALIVE",
        });
        return nextPlayers.length > 0 ? nextPlayers : currentPlayers;
      });
      setSelectedOption(null);
      setSubmittedOption(null);
      setQuestionStartedAt(Date.now());
      setStatusMessage("Answer to stay alive.");
      setError(null);
    };

    const handlePlayerProgress = (payload: PlayerProgressPayload) => {
      setPlayers((currentPlayers) =>
        applyPlayerProgress(currentPlayers, payload, {
          defaultStatus: "ALIVE",
        }),
      );
      setStatusMessage("Survival board updated.");
    };

    const handlePlayerEliminated = (payload: PlayerEliminatedPayload) => {
      const message =
        payload.message ??
        `${payload.name ?? "A player"} was eliminated.`;

      setEliminationNotices((currentNotices) => [message, ...currentNotices]);
      setPlayers((currentPlayers) =>
        currentPlayers.map((player) =>
          player.userId === payload.userId
            ? {
                ...player,
                status: payload.status ?? "ELIMINATED",
                lives: payload.livesLeft ?? player.lives,
              }
            : player,
        ),
      );
      setStatusMessage(message);
    };

    const handleMatchOver = (payload: ArenaMatchResultPayload) => {
      navigateToResults(
        withMissedQuestionDetails(payload, questionHistoryRef.current),
      );
    };

    const handlePlayerLeft = (payload: unknown) => {
      setStatusMessage(getSocketMessage(payload, "A player left the arena."));
    };

    const handleError = (payload: unknown) => {
      setError(getSocketMessage(payload, "Battle Royale socket error."));
    };

    return registerSocketListeners(socket, {
      "pvp:nextQuestion": handleNextQuestion,
      "pvp:playerProgress": handlePlayerProgress,
      "pvp:playerEliminated": handlePlayerEliminated,
      "pvp:matchOver": handleMatchOver,
      "pvp:playerLeft": handlePlayerLeft,
      "pvp:error": handleError,
    });
  }, [navigateToResults, socket]);

  const canAnswer = canSubmitAnswer({
    currentQuestionId: currentQuestion?.question.id,
    roomId: match?.roomId,
    socket,
    submittedOption,
  });

  const submitAnswer = useCallback(
    (answer: string) => {
      if (!socket || !match?.roomId || !currentQuestion || submittedOption) {
        return;
      }

      const responseTime = getResponseTime(questionStartedAt);

      setSelectedOption(answer);
      setSubmittedOption(answer);
      rememberArenaSelectedAnswer(
        questionHistoryRef.current,
        currentQuestion.question.id,
        answer,
      );
      setStatusMessage("Answer submitted. Waiting for survival update...");
      socket.emit("pvp:submitAnswer", {
        roomId: match.roomId,
        questionId: currentQuestion.question.id,
        battleQuestionId: currentQuestion.question.battleQuestionId,
        answer,
        responseTime,
      });
    },
    [currentQuestion, match?.roomId, questionStartedAt, socket, submittedOption],
  );

  const effectivePlayers = useMemo(() => {
    const initialPlayers = normalizeArenaPlayers(match?.players, {
      defaultStatus: "ALIVE",
    });

    if (players.length === 0) {
      return sortPlayers(initialPlayers);
    }

    const knownIds = new Set(players.map((player) => player.userId));
    return sortPlayers([
      ...players,
      ...initialPlayers.filter((player) => !knownIds.has(player.userId)),
    ]);
  }, [match?.players, players]);

  const aliveCount = effectivePlayers.filter(
    (player) => player.status !== "ELIMINATED",
  ).length;

  return {
    aliveCount,
    canAnswer,
    connectionError,
    currentQuestion,
    currentSocketId: socket?.id ?? null,
    eliminationNotices,
    error,
    isConnected,
    match,
    players: effectivePlayers,
    selectedOption,
    statusMessage,
    submittedOption,
    submitAnswer,
  };
}
