import { Card } from "@/src/components/ui/Card";

export function BattleRoyaleStatus({
  aliveCount,
  currentLives,
  eliminationNotices,
}: {
  aliveCount: number;
  currentLives: number;
  eliminationNotices: string[];
}) {
  return (
    <Card className="border-secondary/30 bg-primary-container text-white shadow-[0_0_35px_rgba(0,227,253,0.12)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="font-label-sm text-label-sm text-secondary-container">
            Battle Royale
          </span>
          <h2 className="mt-1 font-h3 text-h3 text-white">
            {currentLives} {currentLives === 1 ? "life" : "lives"}
          </h2>
        </div>
        <span className="material-symbols-outlined text-secondary-container">
          military_tech
        </span>
      </div>

      <div className="mt-5">
        <p className="mb-4 text-sm font-semibold text-on-primary-container">{aliveCount} survivors remaining</p>
        <h3 className="text-sm font-bold uppercase text-on-primary-container">
          Elimination notices
        </h3>
        {eliminationNotices.length === 0 ? (
          <p className="mt-2 text-on-primary-container">
            No eliminations reported yet.
          </p>
        ) : (
          <div className="mt-3 grid gap-2">
            {eliminationNotices.slice(0, 4).map((notice) => (
              <p
                className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2 text-sm font-semibold"
                key={notice}
              >
                {notice}
              </p>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
