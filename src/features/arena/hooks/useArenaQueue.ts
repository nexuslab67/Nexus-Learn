"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSocket } from "@/src/lib/socket/useSocket";
import type { ArenaMatch } from "@/src/types/arena";
import { storeArenaMatchReady } from "../match-storage";
import { getArenaGameplayRoute } from "../gameplay-routes";
import type { ArenaConfigPayload, ArenaLobbyUpdate, ArenaQueueState } from "../types";

const INITIAL_QUEUE_STATE: ArenaQueueState = {
  status: "idle",
  message: null,
  error: null,
  lobby: null,
  match: null,
};

const isDevelopment = process.env.NODE_ENV === "development";

function getSocketMessage(payload: unknown, fallback: string) {
  if (payload && typeof payload === "object" && "message" in payload) {
    const message = (payload as { message?: unknown }).message;
    if (typeof message === "string") {
      return message;
    }
  }

  return fallback;
}

export function useArenaQueue() {
  const router = useRouter();
  const { connect, connectionError, isConnected, socket } = useSocket();
  const [state, setState] = useState<ArenaQueueState>(INITIAL_QUEUE_STATE);
  const navigatingToRoomRef = useRef<string | null>(null);

  useEffect(() => {
    connect();
  }, [connect]);

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    const handleQueueJoined = (payload: ArenaLobbyUpdate & { message?: string }) => {
      if (isDevelopment) {
        console.info("[Arena matchmaking] Join success", payload);
      }
      setState((currentState) => ({
        ...currentState,
        status: payload.lobbyId ? "lobby" : "queued",
        message: payload.message ?? "You joined the matchmaking queue.",
        error: null,
        lobby: payload,
      }));
    };

    const handleLobbyUpdate = (payload: ArenaLobbyUpdate) => {
      setState((currentState) => ({
        ...currentState,
        status: "lobby",
        message: "Lobby updated.",
        error: null,
        lobby: payload,
      }));
    };

    const handleMatchReady = (payload: ArenaMatch) => {
      if (navigatingToRoomRef.current === payload.roomId) {
        return;
      }

      navigatingToRoomRef.current = payload.roomId;
      const gameplayRoute = getArenaGameplayRoute(payload.mode);
      if (isDevelopment) {
        console.info("[Arena matchmaking] Match ready", {
          roomId: payload.roomId,
          mode: payload.mode,
          gameplayRoute,
        });
      }
      storeArenaMatchReady(payload);
      setState((currentState) => ({
        ...currentState,
        status: "ready",
        message: "Match ready. Starting game...",
        error: null,
        match: payload,
      }));
      router.push(gameplayRoute);
    };

    const handleError = (payload: unknown) => {
      setState((currentState) => ({
        ...currentState,
        error: getSocketMessage(payload, "Arena matchmaking failed."),
      }));
    };

    const handleCancelSuccess = (payload: unknown) => {
      setState((currentState) => ({
        ...currentState,
        status: "cancelled",
        message: getSocketMessage(payload, "You left the matchmaking queue."),
        error: null,
      }));
    };

    socket.on("pvp:queueJoinedSuccess", handleQueueJoined);
    socket.on("pvp:lobbyUpdate", handleLobbyUpdate);
    socket.on("pvp:matchReady", handleMatchReady);
    socket.on("pvp:error", handleError);
    socket.on("pvp:cancelQueueSuccess", handleCancelSuccess);

    return () => {
      socket.off("pvp:queueJoinedSuccess", handleQueueJoined);
      socket.off("pvp:lobbyUpdate", handleLobbyUpdate);
      socket.off("pvp:matchReady", handleMatchReady);
      socket.off("pvp:error", handleError);
      socket.off("pvp:cancelQueueSuccess", handleCancelSuccess);
    };
  }, [router, socket]);

  const joinQueue = useCallback(
    (payload: ArenaConfigPayload) => {
      setState({
        ...INITIAL_QUEUE_STATE,
        status: "joining",
        message: "Joining matchmaking...",
      });
      if (!socket?.connected) {
        setState((currentState) => ({
          ...currentState,
          status: "idle",
          error: "Arena socket disconnected before the queue request was sent.",
        }));
        return;
      }
      if (isDevelopment) {
        console.info("[Arena matchmaking] Emitting join request", payload);
      }
      socket.emit("pvp:joinQueue", payload);
    },
    [socket],
  );

  const cancelQueue = useCallback(() => {
    socket?.emit("pvp:cancelQueue");
  }, [socket]);

  return {
    ...state,
    connectionError,
    isConnected,
    cancelQueue,
    joinQueue,
  };
}
