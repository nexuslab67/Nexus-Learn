import { Card } from "@/src/components/ui/Card";
import {
  formatFinishPosition,
  getPlayerBadgeLabel,
  getPlayerDisplayName,
  isCurrentArenaPlayer,
} from "../shared/gameplay-utils";
import type { ArenaLeaderboardEntry } from "../../types";

export function SprintGrandPrixTrack({
  currentRank,
  currentSocketId,
  currentUserId,
  players,
  totalQuestions,
}: {
  currentRank: number | null;
  currentSocketId?: string | null;
  currentUserId?: string | null;
  players: ArenaLeaderboardEntry[];
  totalQuestions: number;
}) {
  const hasCurrentPlayer = players.some((player) =>
    isCurrentArenaPlayer(player, { currentSocketId, currentUserId }),
  );

  return (
    <Card className="border-secondary/30 bg-primary-container text-white shadow-[0_0_35px_rgba(0,227,253,0.12)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="font-label-sm text-label-sm text-secondary-container">
            Multi-player race
          </span>
          <h2 className="mt-1 font-h3 text-h3 text-white">
            {currentRank ? `Current rank: #${currentRank}` : "Waiting for rank"}
          </h2>
        </div>
        <span className="material-symbols-outlined text-secondary-container">
          emoji_events
        </span>
      </div>

      <div className="mt-6 grid gap-5">
        {players.length === 0 ? (
          <p className="text-on-primary-container">Waiting for racers...</p>
        ) : (
          players.map((player, index) => {
            const hasProgress = typeof player.progress === "number";
            const progress = Math.min(
              Math.max(Number(player.progress ?? 0), 0),
              totalQuestions || 1,
            );
            const percent =
              hasProgress && totalQuestions > 0
                ? Math.round((progress / totalQuestions) * 100)
                : 0;
            const badge = getPlayerBadgeLabel(player, {
              currentSocketId,
              currentUserId,
              hasCurrentPlayer,
              totalPlayers: players.length,
            });

            return (
              <div className="rounded-lg border border-white/10 bg-surface-container-low/50 p-3" key={player.userId}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm font-semibold">
                  <span className="flex min-w-0 flex-col gap-1">
                    {badge ? (
                      <span className="text-[10px] font-bold uppercase text-secondary-container">
                        {badge}
                      </span>
                    ) : null}
                    <span className="truncate">
                      #{index + 1} {getPlayerDisplayName(player, index)}
                    </span>
                  </span>
                  <span>
                    {player.finishPosition
                      ? `Finished ${formatFinishPosition(player.finishPosition)}`
                      : hasProgress
                        ? `${progress}/${totalQuestions || "?"}`
                        : "Progress pending"}
                  </span>
                </div>
                <div className="relative h-4 overflow-hidden rounded-full bg-surface-container-high">
                  <div
                    className="h-full rounded-full bg-secondary shadow-[0_0_14px_rgba(0,227,253,0.4)]"
                    style={{ width: `${percent}%` }}
                  />
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-black text-white">
                    FINISH
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}
