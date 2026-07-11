"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSocket } from "@/src/lib/socket/useSocket";
import type { ArenaMatchPlayer } from "@/src/types/arena";
import type { ArenaLeaderboardEntry, ArenaMatchResultPayload } from "../../types";
import {
  canSubmitAnswer,
  getResponseTime,
  getSocketMessage,
  normalizeArenaPlayers,
  rememberArenaQuestion,
  rememberArenaSelectedAnswer,
  registerSocketListeners,
  withMissedQuestionDetails,
  type ArenaQuestionHistory,
} from "../shared/gameplay-utils";
import { useArenaResultNavigation } from "../shared/useArenaResultNavigation";
import { useStoredArenaMatch } from "../shared/useStoredArenaMatch";

export interface FlashClashQuestionPayload {
  roomId: string;
  currentQuestionIndex: number;
  totalQuestions: number;
  question: {
    id: string;
    battleQuestionId?: string;
    text: string;
    options: string[] | Record<string, string>;
  };
  players?: Record<string, FlashClashPlayerState> | ArenaMatchPlayer[];
  presetConfig?: {
    secondsPerQuestion?: number;
  };
}

export interface FlashClashPlayerState {
  userId?: string;
  id?: string;
  name?: string;
  score?: number;
  status?: string;
  wrongQuestionIds?: string[];
}

interface PlayerAnsweredPayload {
  userId?: string;
  score?: number;
  isCorrect?: boolean;
  velocityBonus?: number;
}

interface RoundResultPayload {
  roomId?: string;
  questionId?: string;
  players?: ArenaLeaderboardEntry[];
}

export function useFlashClashGame() {
  const match = useStoredArenaMatch("FLASH_CLASH");
  const navigateToResults = useArenaResultNavigation();
  const { connect, connectionError, isConnected, socket } = useSocket();
  const [currentQuestion, setCurrentQuestion] =
    useState<FlashClashQuestionPayload | null>(null);
  const [players, setPlayers] = useState<ArenaLeaderboardEntry[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submittedOption, setSubmittedOption] = useState<string | null>(null);
  const [questionStartedAt, setQuestionStartedAt] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [timeLimit, setTimeLimit] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState("Waiting for question...");
  const [error, setError] = useState<string | null>(null);
  const questionHistoryRef = useRef<ArenaQuestionHistory>(new Map());

  useEffect(() => {
    connect();
  }, [connect]);

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    const handleNextQuestion = (payload: FlashClashQuestionPayload) => {
      const seconds = payload.presetConfig?.secondsPerQuestion ?? 15;
      rememberArenaQuestion(questionHistoryRef.current, payload.question);
      setCurrentQuestion(payload);
      setPlayers(normalizeArenaPlayers(payload.players));
      setSelectedOption(null);
      setSubmittedOption(null);
      setQuestionStartedAt(Date.now());
      setTimeRemaining(seconds);
      setTimeLimit(seconds);
      setStatusMessage("Choose your answer.");
      setError(null);
    };

    const handlePlayerAnswered = (payload: PlayerAnsweredPayload) => {
      setPlayers((currentPlayers) =>
        currentPlayers.map((player) =>
          player.userId === payload.userId
            ? { ...player, score: payload.score ?? player.score }
            : player,
        ),
      );
      setStatusMessage(
        payload.isCorrect === undefined
          ? "A player answered."
          : payload.isCorrect
            ? "Answer submitted correctly."
            : "Answer submitted.",
      );
    };

    const handleRoundResult = (payload: RoundResultPayload) => {
      if (payload.players) {
        setPlayers(payload.players);
      }
      setStatusMessage("Round complete. Waiting for next question...");
      setSubmittedOption(null);
    };

    const handleMatchOver = (payload: ArenaMatchResultPayload) => {
      navigateToResults(
        withMissedQuestionDetails(payload, questionHistoryRef.current),
      );
    };

    const handlePlayerLeft = (payload: unknown) => {
      setStatusMessage(getSocketMessage(payload, "A player left the match."));
    };

    const handleError = (payload: unknown) => {
      setError(getSocketMessage(payload, "Flash Clash socket error."));
    };

    return registerSocketListeners(socket, {
      "pvp:nextQuestion": handleNextQuestion,
      "pvp:playerAnswered": handlePlayerAnswered,
      "pvp:roundResult": handleRoundResult,
      "pvp:matchOver": handleMatchOver,
      "pvp:playerLeft": handlePlayerLeft,
      "pvp:error": handleError,
    });
  }, [navigateToResults, socket]);

  useEffect(() => {
    if (!currentQuestion || timeRemaining === null) {
      return undefined;
    }

    if (timeRemaining <= 0) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setTimeRemaining((current) =>
        current === null ? null : Math.max(current - 1, 0),
      );
    }, 1000);

    return () => window.clearInterval(interval);
  }, [currentQuestion, timeRemaining]);

  const canSubmit = canSubmitAnswer({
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
      setStatusMessage("Answer submitted. Waiting for round result...");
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
    if (players.length > 0) {
      return players;
    }

    return normalizeArenaPlayers(match?.players);
  }, [match?.players, players]);

  return {
    canSubmit,
    connectionError,
    currentQuestion,
    currentSocketId: socket?.id ?? null,
    error,
    isConnected,
    match,
    players: effectivePlayers,
    selectedOption,
    statusMessage,
    submittedOption,
    timeLimit,
    timeRemaining,
    setSelectedOption,
    submitAnswer,
  };
}
