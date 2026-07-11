import { Card } from "@/src/components/ui/Card";
import {
  getPlayerBadgeLabel,
  getPlayerDisplayName,
  isCurrentArenaPlayer,
} from "../shared/gameplay-utils";
import type { ArenaLeaderboardEntry } from "../../types";

export function BattleRoyalePlayers({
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
      <h2 className="font-h3 text-h3 text-primary">Survival board</h2>
      {players.length === 0 ? (
        <p className="mt-2 text-body-md text-on-surface-variant">
          Waiting for player data...
        </p>
      ) : (
        <div className="mt-4 grid gap-3">
          {players.map((player, index) => {
            const eliminated = player.status === "ELIMINATED";
            const badge = getPlayerBadgeLabel(player, {
              currentSocketId,
              currentUserId,
              hasCurrentPlayer,
              totalPlayers: players.length,
            });

            return (
              <div
                className={`rounded-lg px-3 py-2 ${
                  eliminated
                    ? "border border-error/40 bg-error-container text-on-error-container"
                    : "border border-outline-variant/60 bg-surface-container-low text-primary"
                }`}
                key={player.userId}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 flex-col gap-1">
                    {badge ? (
                      <span className="text-[10px] font-bold uppercase text-secondary">
                        {badge}
                      </span>
                    ) : null}
                    <span className="truncate font-semibold">
                      {getPlayerDisplayName(player, index)}
                    </span>
                  </span>
                  <span className="font-bold">{player.score ?? 0} pts</span>
                </div>
                <p className="mt-1 text-xs font-bold uppercase">
                  {eliminated ? "Eliminated" : "Alive"}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
