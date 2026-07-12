"use client";

import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import { getRoomStatusLabel } from "../shared/gameplay-utils";
import { ArenaStartCountdown } from "../shared/ArenaStartCountdown";
import { ArenaAvailabilityNotice } from "../shared/ArenaAvailabilityNotice";
import { BattleRoyalePlayers } from "./BattleRoyalePlayers";
import { BattleRoyaleQuestion } from "./BattleRoyaleQuestion";
import { BattleRoyaleStatus } from "./BattleRoyaleStatus";
import { useBattleRoyaleGame } from "./useBattleRoyaleGame";
import { ArenaFeedbackOverlay } from "../shared/ArenaFeedbackOverlay";

export function BattleRoyaleGame() {
  const {
    aliveCount,
    canAnswer,
    connectionError,
    currentQuestion,
    currentSocketId,
    currentLives,
    eliminationNotices,
    error,
    feedback,
    isConnected,
    match,
    players,
    selectedOption,
    statusMessage,
    startPhase,
    submittedOption,
    timeRemaining,
    submitAnswer,
  } = useBattleRoyaleGame();
  const { user } = useAuth();

  if (!match) {
    return (
      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
        <ErrorState
          message="No Battle Royale match was found in this browser session."
          title="Match unavailable"
        />
        <Link href="/arena">
          <Button>Back to Arena</Button>
        </Link>
      </section>
    );
  }

  return (
    <>
      {startPhase === "STARTING" ? <ArenaStartCountdown /> : null}
      <ArenaFeedbackOverlay feedback={feedback} />
      <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <ArenaAvailabilityNotice message={match.availabilityNotice} />
      <header className="rounded-xl border border-secondary/30 bg-primary-container p-6 text-white shadow-[0_0_45px_rgba(0,227,253,0.14)]">
        <span className="font-label-sm text-label-sm text-secondary-container">
          Battle Royale
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-white">
          {match.subjectName ?? "Arena Survival"}
        </h1>
        <div className="mt-4 grid gap-2 text-sm font-semibold sm:grid-cols-3">
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">Socket: {isConnected ? "Connected" : "Disconnected"}</span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">{getRoomStatusLabel(match.roomId)}</span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">Players: {players.length || match.players.length}</span>
        </div>
      </header>

      {connectionError ? (
        <ErrorState message={connectionError} title="Socket connection error" />
      ) : null}
      {error ? <ErrorState message={error} title="Battle Royale error" /> : null}

      <BattleRoyaleStatus
        aliveCount={aliveCount}
        currentLives={currentLives}
        eliminationNotices={eliminationNotices}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {currentQuestion ? (
            <BattleRoyaleQuestion
              canAnswer={canAnswer}
              onSelect={submitAnswer}
              questionPayload={currentQuestion}
              selectedOption={selectedOption}
              submittedOption={submittedOption}
              timeRemaining={timeRemaining}
            />
          ) : (
            <Card className="border-secondary/25 bg-surface-container-lowest/85">
              <LoadingState message="Waiting for the next survival question..." />
            </Card>
          )}
          <Card className="border-secondary/25 bg-surface-container-lowest/85">
            <p className="font-semibold text-primary">{statusMessage}</p>
          </Card>
        </div>
        <BattleRoyalePlayers
          currentSocketId={currentSocketId}
          currentUserId={user?.id}
          players={players}
        />
      </div>
      </section>
    </>
  );
}
