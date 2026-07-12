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
import { SprintGrandPrixLeaderboard } from "./SprintGrandPrixLeaderboard";
import { SprintGrandPrixQuestion } from "./SprintGrandPrixQuestion";
import { SprintGrandPrixTrack } from "./SprintGrandPrixTrack";
import { useSprintGrandPrixGame } from "./useSprintGrandPrixGame";

export function SprintGrandPrixGame() {
  const {
    canAnswer,
    connectionError,
    currentQuestion,
    currentRank,
    currentSocketId,
    error,
    isConnected,
    match,
    players,
    raceCompleteMessage,
    selectedOption,
    statusMessage,
    startPhase,
    submittedOption,
    totalQuestions,
    submitAnswer,
  } = useSprintGrandPrixGame();
  const { user } = useAuth();

  if (!match) {
    return (
      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
        <ErrorState
          message="No Sprint Grand Prix match was found in this browser session."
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
      <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <ArenaAvailabilityNotice message={match.availabilityNotice} />
      <header className="rounded-xl border border-secondary/30 bg-primary-container p-6 text-white shadow-[0_0_45px_rgba(0,227,253,0.14)]">
        <span className="font-label-sm text-label-sm text-secondary-container">
          Sprint Grand Prix
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-white">
          {match.subjectName ?? "Arena Grand Prix"}
        </h1>
        <div className="mt-4 grid gap-2 text-sm font-semibold sm:grid-cols-3">
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">Socket: {isConnected ? "Connected" : "Disconnected"}</span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">{getRoomStatusLabel(match.roomId)}</span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">Racers: {players.length || match.players.length}</span>
        </div>
      </header>

      {connectionError ? (
        <ErrorState message={connectionError} title="Socket connection error" />
      ) : null}
      {error ? (
        <ErrorState message={error} title="Sprint Grand Prix error" />
      ) : null}

      <SprintGrandPrixTrack
        currentRank={currentRank}
        currentSocketId={currentSocketId}
        currentUserId={user?.id}
        players={players}
        totalQuestions={totalQuestions}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {currentQuestion ? (
            <SprintGrandPrixQuestion
              canAnswer={canAnswer}
              onSelect={submitAnswer}
              questionPayload={currentQuestion}
              selectedOption={selectedOption}
              submittedOption={submittedOption}
            />
          ) : (
            <Card className="border-secondary/25 bg-surface-container-lowest/85">
              <LoadingState message="Waiting for your next Grand Prix question..." />
            </Card>
          )}
          <Card className="border-secondary/25 bg-surface-container-lowest/85">
            <p className="font-semibold text-primary">
              {raceCompleteMessage ?? statusMessage}
            </p>
          </Card>
        </div>
        <SprintGrandPrixLeaderboard
          currentSocketId={currentSocketId}
          currentUserId={user?.id}
          players={players}
        />
      </div>
      </section>
    </>
  );
}
