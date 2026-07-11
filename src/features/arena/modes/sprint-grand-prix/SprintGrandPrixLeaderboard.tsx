import { Card } from "@/src/components/ui/Card";
import {
  formatFinishPosition,
  getPlayerBadgeLabel,
  getPlayerDisplayName,
  isCurrentArenaPlayer,
} from "../shared/gameplay-utils";
import type { ArenaLeaderboardEntry } from "../../types";

export function SprintGrandPrixLeaderboard({
  currentSocketId,
  currentUserId,
  players,
}: {
  currentSocketId?: string | null;
  currentUserId?: string | null;
  players: ArenaLeaderboardEntry[];
}) {
  const hasCurrentPlayer = players.some((player) =>
    isCurrentArenaPlayer(player, { currentSocketId, currentUserId }),
  );

  return (
    <Card className="border-secondary/25 bg-surface-container-lowest/85">
      <h2 className="font-h3 text-h3 text-primary">Grand Prix standings</h2>
      {players.length === 0 ? (
        <p className="mt-2 text-body-md text-on-surface-variant">
          Waiting for the pack to move...
        </p>
      ) : (
        <div className="mt-4 grid gap-3">
          {players.map((player, index) => {
            const badge = getPlayerBadgeLabel(player, {
              currentSocketId,
              currentUserId,
              hasCurrentPlayer,
              totalPlayers: players.length,
            });

            return (
              <div
                className="flex items-center justify-between rounded-lg border border-outline-variant/60 bg-surface-container-low px-3 py-2"
                key={player.userId}
              >
                <span className="flex min-w-0 flex-col gap-1">
                  {badge ? (
                    <span className="text-[10px] font-bold uppercase text-secondary">
                      {badge}
                    </span>
                  ) : null}
                  <span className="truncate font-semibold text-primary">
                    #{index + 1} {getPlayerDisplayName(player, index)}
                  </span>
                </span>
                <span className="text-right font-bold text-secondary">
                  {player.finishPosition
                    ? formatFinishPosition(player.finishPosition)
                    : `${player.score ?? 0} pts`}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
