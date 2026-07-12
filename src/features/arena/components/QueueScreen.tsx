"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { useArenaConfig } from "../hooks/useArenaConfig";
import { useArenaQueue } from "../hooks/useArenaQueue";

function formatConfigLabel(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function QueueScreen() {
  const router = useRouter();
  const hasJoinedRef = useRef(false);
  const [now, setNow] = useState(Date.now());
  const { areOptionsReady, availableTopics, config, isConfigHydrated, queuePayload } = useArenaConfig();
  const {
    cancelQueue,
    connectionError,
    error,
    isConnected,
    joinQueue,
    lobby,
    message,
    status,
  } = useArenaQueue();

  useEffect(() => {
    if (!queuePayload || hasJoinedRef.current) {
      return;
    }

    if (isConnected) {
      hasJoinedRef.current = true;
      joinQueue(queuePayload);
    }
  }, [isConnected, joinQueue, queuePayload]);

  useEffect(() => {
    if (!lobby?.lobbyStartedAt || !lobby.lobbyDurationMs || status === "ready") return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [lobby?.lobbyDurationMs, lobby?.lobbyStartedAt, status]);

  function handleCancel() {
    cancelQueue();
    router.push("/arena/config");
  }

  if (!isConfigHydrated || !areOptionsReady) {
    return <Card className="m-8 border-secondary/30 bg-primary-container text-white">Restoring Arena configuration...</Card>;
  }

  if (!queuePayload) {
    return (
      <ErrorState
        message="Arena configuration is incomplete. Choose match type, mode, and subject first."
        onRetry={() => router.push("/arena/config")}
        title="Queue unavailable"
      />
    );
  }

  const selectedTopicNames = config.topicIds
    .map((topicId) => availableTopics.find((topic) => topic.id === topicId)?.name)
    .filter((name): name is string => Boolean(name));
  const showTimedLobby = ["BATTLE_ROYALE", "SPRINT_GRAND_PRIX"].includes(queuePayload.mode) && Boolean(lobby?.lobbyStartedAt && lobby?.lobbyDurationMs);
  const remainingMs = showTimedLobby ? Math.max(0, lobby!.lobbyStartedAt! + lobby!.lobbyDurationMs! - now) : 0;
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const lobbyPercent = showTimedLobby ? Math.max(0, Math.min(100, (remainingMs / lobby!.lobbyDurationMs!) * 100)) : 0;

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <Card className="border-secondary/30 bg-primary-container text-white shadow-[0_0_45px_rgba(0,227,253,0.14)]">
        <span className="font-label-sm text-label-sm text-secondary-container">
          Matchmaking
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-white">Searching Arena</h1>
        <p className="mt-3 text-body-lg text-on-primary-container">
          {message ?? "Connecting to matchmaking..."}
        </p>
        <div className="mt-6 grid gap-3 text-sm font-semibold sm:grid-cols-2">
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
            Socket: {isConnected ? "Connected" : "Disconnected"}
          </span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
            Status: {status}
          </span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
            Match type: {formatConfigLabel(queuePayload.matchType)}
          </span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
            Mode: {formatConfigLabel(queuePayload.mode)}
          </span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
            Subject: {config.subjectName || "Not selected"}
          </span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
            Tier: {formatConfigLabel(queuePayload.arenaTier)}
          </span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
            Difficulty: {formatConfigLabel(queuePayload.difficulty ?? "MEDIUM")}
          </span>
          {queuePayload.mode !== "BATTLE_ROYALE" ? (
            <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
              Questions requested: {queuePayload.totalQuestions}
            </span>
          ) : null}
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
            Time per question: {queuePayload.secondsPerQuestion ?? 15}s
          </span>
          {selectedTopicNames.length > 0 ? (
            <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2 sm:col-span-2">
              Topics: {selectedTopicNames.join(", ")}
            </span>
          ) : null}
        </div>
      </Card>

      {connectionError ? (
        <ErrorState message={connectionError} title="Socket connection error" />
      ) : null}
      {error ? <ErrorState message={error} title="Arena queue error" /> : null}

      {lobby ? (
        <Card className="border-secondary/25 bg-surface-container-lowest/85">
          <h2 className="font-h3 text-h3 text-primary">{queuePayload.mode === "BATTLE_ROYALE" ? "Preparing Battle Royale" : queuePayload.mode === "SPRINT_GRAND_PRIX" ? "Preparing the race" : "Lobby status"}</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Players: {lobby.playerCount ?? 1}
            {lobby.maxPlayers ? `/${lobby.maxPlayers}` : ""}
          </p>
          {lobby.minPlayers ? <p className="mt-1 text-sm text-on-surface-variant">Minimum to start: {lobby.minPlayers}</p> : null}
          {showTimedLobby ? <div className="mt-4"><div className="flex justify-between text-sm font-semibold text-primary"><span>Match starts in</span><span>{remainingSeconds}s</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-container-high"><div className="h-full rounded-full bg-secondary transition-[width] duration-1000 ease-linear" style={{ width: `${lobbyPercent}%` }} /></div></div> : null}
        </Card>
      ) : null}

      <div className="flex justify-between gap-3">
        <Link href="/arena/config">
          <Button variant="ghost">Edit config</Button>
        </Link>
        <Button onClick={handleCancel} variant="danger">
          Cancel queue
        </Button>
      </div>
    </section>
  );
}
