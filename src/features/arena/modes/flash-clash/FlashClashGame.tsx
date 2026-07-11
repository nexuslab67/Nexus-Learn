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
import { FlashClashQuestion } from "./FlashClashQuestion";
import { FlashClashScoreboard } from "./FlashClashScoreboard";
import { useFlashClashGame } from "./useFlashClashGame";

export function FlashClashGame() {
  const {
    canSubmit,
    connectionError,
    currentQuestion,
    currentSocketId,
    error,
    isConnected,
    match,
    players,
    selectedOption,
    statusMessage,
    submittedOption,
    timeLimit,
    timeRemaining,
    submitAnswer,
  } = useFlashClashGame();
  const { user } = useAuth();
  const timePercent =
    timeRemaining !== null && timeLimit ? Math.max((timeRemaining / timeLimit) * 100, 0) : 0;

  if (!match) {
    return (
      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
        <ErrorState
          message="No Flash Clash match was found in this browser session."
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
      <ArenaStartCountdown />
      <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <ArenaAvailabilityNotice message={match.availabilityNotice} />
      <header className="rounded-xl border border-secondary/30 bg-primary-container p-6 text-white shadow-[0_0_45px_rgba(0,227,253,0.14)]">
        <span className="font-label-sm text-label-sm text-secondary-container">
          Flash Clash
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-white">
          {match.subjectName ?? "Arena Match"}
        </h1>
        <div className="mt-4 grid gap-2 text-sm font-semibold sm:grid-cols-3">
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">Socket: {isConnected ? "Connected" : "Disconnected"}</span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">{getRoomStatusLabel(match.roomId)}</span>
          <span className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2">
            Timer: {timeRemaining === null ? "Waiting" : `${timeRemaining}s`}
          </span>
        </div>
        {timeRemaining !== null && timeLimit ? (
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-container-high/80">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                timePercent <= 25
                  ? "bg-error shadow-[0_0_14px_rgba(255,84,73,0.35)]"
                  : "bg-secondary shadow-[0_0_14px_rgba(0,227,253,0.35)]"
              }`}
              style={{ width: `${timePercent}%` }}
            />
          </div>
        ) : null}
      </header>

      {connectionError ? (
        <ErrorState message={connectionError} title="Socket connection error" />
      ) : null}
      {error ? <ErrorState message={error} title="Flash Clash error" /> : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {currentQuestion ? (
            <FlashClashQuestion
              canSubmit={canSubmit}
              onSelect={submitAnswer}
              questionPayload={currentQuestion}
              selectedOption={selectedOption}
              submittedOption={submittedOption}
            />
          ) : (
            <Card className="border-secondary/25 bg-surface-container-lowest/85">
              <LoadingState message="Waiting for next question..." />
            </Card>
          )}
          <Card className="border-secondary/25 bg-surface-container-lowest/85">
            <p className="font-semibold text-primary">{statusMessage}</p>
          </Card>
        </div>
        <FlashClashScoreboard
          currentSocketId={currentSocketId}
          currentUserId={user?.id}
          players={players}
        />
      </div>
      </section>
    </>
  );
}
