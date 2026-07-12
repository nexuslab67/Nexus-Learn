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
  mergeArenaPlayers,
  normalizeArenaPlayers,
  rememberArenaQuestion,
  rememberArenaSelectedAnswer,
  type PlayerProgressPayload,
  registerSocketListeners,
  sortByRacePosition,
  withMissedQuestionDetails,
  type ArenaQuestionHistory,
} from "../shared/gameplay-utils";
import { useArenaResultNavigation } from "../shared/useArenaResultNavigation";
import { useStoredArenaMatch } from "../shared/useStoredArenaMatch";

export interface SprintGrandPrixQuestionPayload {
  roomId: string;
  currentQuestionIndex: number;
  totalQuestions: number;
  fetchedQuestions?: number;
  trackLength?: number;
  question: {
    id: string;
    battleQuestionId?: string;
    text: string;
    options: string[] | Record<string, string>;
  };
  players?: Record<string, SprintGrandPrixPlayerState> | ArenaMatchPlayer[];
  presetConfig?: Record<string, unknown>;
}

export interface SprintGrandPrixPlayerState {
  userId?: string;
  id?: string;
  name?: string;
  score?: number;
  progress?: number;
  total?: number;
  status?: string;
  wrongQuestionIds?: string[];
}

interface RaceCompletePayload {
  message?: string;
  finalScore?: number;
  finishPosition?: number;
  progress?: number;
  total?: number;
}

export function useSprintGrandPrixGame() {
  const match = useStoredArenaMatch("SPRINT_GRAND_PRIX");
  const navigateToResults = useArenaResultNavigation();
  const { connect, connectionError, isConnected, socket } = useSocket();
  const [currentQuestion, setCurrentQuestion] =
    useState<SprintGrandPrixQuestionPayload | null>(null);
  const [startPhase, setStartPhase] = useState<"WAITING" | "STARTING" | "PLAYING">("WAITING");
  const [players, setPlayers] = useState<ArenaLeaderboardEntry[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submittedOption, setSubmittedOption] = useState<string | null>(null);
  const [questionStartedAt, setQuestionStartedAt] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState(
    "Waiting for Grand Prix start...",
  );
  const [raceCompleteMessage, setRaceCompleteMessage] = useState<string | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const questionHistoryRef = useRef<ArenaQuestionHistory>(new Map());

  useEffect(() => {
    connect();
  }, [connect]);

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    const handleNextQuestion = (payload: SprintGrandPrixQuestionPayload) => {
      setStartPhase("PLAYING");
      rememberArenaQuestion(questionHistoryRef.current, payload.question);
      setCurrentQuestion(payload);
      setPlayers((currentPlayers) => {
        const nextPlayers = normalizeArenaPlayers(payload.players);
        return mergeArenaPlayers(currentPlayers, nextPlayers);
      });
      setSelectedOption(null);
      setSubmittedOption(null);
      setQuestionStartedAt(Date.now());
      setStatusMessage("Answer to keep pace with the pack.");
      setError(null);
    };

    const handlePlayerProgress = (payload: PlayerProgressPayload) => {
      setPlayers((currentPlayers) =>
        applyPlayerProgress(currentPlayers, payload, { replaceScore: true }),
      );
      setStatusMessage("Grand Prix standings updated.");
    };

    const handleRaceComplete = (payload: RaceCompletePayload) => {
      setRaceCompleteMessage(
        payload.message ??
          `Race complete. Final score: ${payload.finalScore ?? 0}`,
      );
      if (socket?.id) {
        setPlayers((currentPlayers) =>
          currentPlayers.map((player) =>
            player.socketId === socket.id
              ? {
                  ...player,
                  finished: true,
                  finishPosition:
                    player.finishPosition ?? payload.finishPosition,
                  progress: payload.progress ?? player.progress,
                  total: payload.total ?? player.total,
                }
              : player,
          ),
        );
      }
      setStatusMessage("You crossed the finish line. Waiting for the pack...");
    };

    const handleMatchOver = (payload: ArenaMatchResultPayload) => {
      navigateToResults(
        withMissedQuestionDetails(payload, questionHistoryRef.current),
      );
    };

    const handlePlayerLeft = (payload: unknown) => {
      setStatusMessage(getSocketMessage(payload, "A racer left the Grand Prix."));
    };

    const handleError = (payload: unknown) => {
      setError(getSocketMessage(payload, "Sprint Grand Prix socket error."));
    };

    const handleStartCountdown = () => setStartPhase("STARTING");

    const detach = registerSocketListeners(socket, {
      "pvp:startCountdown": handleStartCountdown,
      "pvp:nextQuestion": handleNextQuestion,
      "pvp:playerProgress": handlePlayerProgress,
      "pvp:raceComplete": handleRaceComplete,
      "pvp:matchOver": handleMatchOver,
      "pvp:playerLeft": handlePlayerLeft,
      "pvp:error": handleError,
    });
    if (match?.roomId) socket.emit("pvp:playerReady", { roomId: match.roomId });
    return detach;
  }, [match?.roomId, navigateToResults, socket]);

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
      setStatusMessage("Answer submitted. Waiting for your next gate...");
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
    const initialPlayers = normalizeArenaPlayers(match?.players);

    if (players.length === 0) {
      return sortByRacePosition(initialPlayers);
    }

    const knownIds = new Set(players.map((player) => player.userId));
    return sortByRacePosition([
      ...players,
      ...initialPlayers.filter((player) => !knownIds.has(player.userId)),
    ]);
  }, [match?.players, players]);

  const totalQuestions =
    currentQuestion?.trackLength ??
    currentQuestion?.totalQuestions ??
    match?.totalQuestions ??
    0;

  const currentRank = useMemo(() => {
    if (!socket?.id) {
      return null;
    }

    const currentPlayerIndex = effectivePlayers.findIndex(
      (player) => player.socketId === socket.id,
    );

    return currentPlayerIndex >= 0 ? currentPlayerIndex + 1 : null;
  }, [effectivePlayers, socket?.id]);

  return {
    canAnswer,
    connectionError,
    currentQuestion,
    currentRank,
    currentSocketId: socket?.id ?? null,
    error,
    isConnected,
    match,
    players: effectivePlayers,
    raceCompleteMessage,
    selectedOption,
    statusMessage,
    startPhase,
    submittedOption,
    totalQuestions,
    submitAnswer,
  };
}
