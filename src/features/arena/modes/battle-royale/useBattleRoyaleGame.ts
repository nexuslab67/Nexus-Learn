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
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import type { ArenaFeedback } from "../shared/ArenaFeedbackOverlay";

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
  const { user } = useAuth();
  const match = useStoredArenaMatch("BATTLE_ROYALE");
  const navigateToResults = useArenaResultNavigation();
  const { connect, connectionError, isConnected, socket } = useSocket();
  const [currentQuestion, setCurrentQuestion] =
    useState<BattleRoyaleQuestionPayload | null>(null);
  const [startPhase, setStartPhase] = useState<"WAITING" | "STARTING" | "PLAYING">("WAITING");
  const [players, setPlayers] = useState<ArenaLeaderboardEntry[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submittedOption, setSubmittedOption] = useState<string | null>(null);
  const [questionStartedAt, setQuestionStartedAt] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState(
    "Waiting for Battle Royale start...",
  );
  const [eliminationNotices, setEliminationNotices] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<ArenaFeedback | null>(null);
  const streakRef = useRef(0);
  const feedbackTimerRef = useRef<number | null>(null);
  const previousAliveCountRef = useRef<number | null>(null);
  const questionHistoryRef = useRef<ArenaQuestionHistory>(new Map());

  useEffect(() => {
    connect();
  }, [connect]);

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    const handleNextQuestion = (payload: BattleRoyaleQuestionPayload) => {
      setStartPhase("PLAYING");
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
      setTimeRemaining(payload.presetConfig?.secondsPerQuestion ?? 15);
      setStatusMessage("Answer to stay alive.");
      setError(null);
    };

    const handlePlayerProgress = (payload: PlayerProgressPayload) => {
      setPlayers((currentPlayers) => {
        const previous = currentPlayers.find((player) => player.userId === payload.userId);
        const nextPlayers = applyPlayerProgress(currentPlayers, payload, {
          defaultStatus: "ALIVE",
        });
        const next = nextPlayers.find((player) => player.userId === payload.userId);
        if (payload.userId === user?.id && Number(next?.lives ?? 0) < Number(previous?.lives ?? next?.lives ?? 0)) showFeedback("-1 LIFE", "danger");
        return nextPlayers;
      });
      setStatusMessage("Survival board updated.");
    };

    const showFeedback = (message: string, tone: ArenaFeedback["tone"]) => {
      if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
      setFeedback({ id: Date.now(), message, tone });
      feedbackTimerRef.current = window.setTimeout(() => setFeedback(null), 700);
    };

    const handlePlayerAnswered = (payload: { userId?: string; isCorrect?: boolean }) => {
      if (payload.userId !== user?.id) return;
      streakRef.current = payload.isCorrect ? streakRef.current + 1 : 0;
      if (streakRef.current === 3) showFeedback("3 IN A ROW", "positive");
    };

    const handlePlayerNoAnswer = (payload: { userId?: string }) => {
      if (payload.userId === user?.id) streakRef.current = 0;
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

    const handleStartCountdown = () => {
      setStartPhase("STARTING");
      if (process.env.NODE_ENV === "development") console.info("[Battle Royale start] Countdown started", { at: Date.now() });
    };

    const detach = registerSocketListeners(socket, {
      "pvp:startCountdown": handleStartCountdown,
      "pvp:nextQuestion": handleNextQuestion,
      "pvp:playerProgress": handlePlayerProgress,
      "pvp:playerAnswered": handlePlayerAnswered,
      "pvp:playerNoAnswer": handlePlayerNoAnswer,
      "pvp:playerEliminated": handlePlayerEliminated,
      "pvp:matchOver": handleMatchOver,
      "pvp:playerLeft": handlePlayerLeft,
      "pvp:error": handleError,
    });
    if (match?.roomId) {
      if (process.env.NODE_ENV === "development") console.info("[Battle Royale start] Listeners attached; player ready", { roomId: match.roomId, at: Date.now() });
      socket.emit("pvp:playerReady", { roomId: match.roomId });
    }
    return detach;
  }, [match?.roomId, navigateToResults, socket, user?.id]);

  useEffect(() => () => {
    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
  }, []);

  const canAnswer = canSubmitAnswer({
    currentQuestionId: currentQuestion?.question.id,
    roomId: match?.roomId,
    socket,
    submittedOption,
  });

  useEffect(() => {
    if (!currentQuestion || submittedOption || timeRemaining === null || timeRemaining <= 0) return;
    const timer = window.setTimeout(() => setTimeRemaining((value) => value === null ? null : Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [currentQuestion, submittedOption, timeRemaining]);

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
  const currentLives = effectivePlayers.find((player) => player.userId === user?.id)?.lives ?? 3;

  useEffect(() => {
    const previous = previousAliveCountRef.current;
    if (previous !== null && previous > 3 && aliveCount === 3) {
      setFeedback({ id: Date.now(), message: "3 SURVIVORS LEFT", tone: "warning" });
      if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = window.setTimeout(() => setFeedback(null), 700);
    }
    previousAliveCountRef.current = aliveCount;
  }, [aliveCount]);

  return {
    aliveCount,
    canAnswer,
    connectionError,
    currentQuestion,
    currentSocketId: socket?.id ?? null,
    currentLives,
    eliminationNotices,
    error,
    feedback,
    isConnected,
    match,
    players: effectivePlayers,
    selectedOption,
    statusMessage,
    startPhase,
    submittedOption,
    timeRemaining,
    submitAnswer,
  };
}
