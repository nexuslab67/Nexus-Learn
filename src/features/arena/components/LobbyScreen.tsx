"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import type { ArenaMatch } from "@/src/types/arena";
import { getStoredArenaMatchReady } from "../match-storage";
import { getArenaGameplayRoute } from "../gameplay-routes";

export function LobbyScreen() {
  const router = useRouter();
  const [match, setMatch] = useState<ArenaMatch | null>(null);

  useEffect(() => {
    const storedMatch = getStoredArenaMatchReady();
    setMatch(storedMatch);

    if (storedMatch) {
      router.replace(getArenaGameplayRoute(storedMatch.mode));
    }
  }, [router]);

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <Card className="border-secondary/30 bg-primary-container text-white shadow-[0_0_45px_rgba(0,227,253,0.14)]">
        <span className="font-label-sm text-label-sm text-secondary-container">
          Arena lobby
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-white">Match ready</h1>
        <p className="mt-3 text-body-lg text-on-primary-container">
          {match
            ? `${match.subjectName ?? "Arena"} ${match.mode} room is ready.`
            : "No stored match is available in this browser session."}
        </p>
        {match?.players?.length ? (
          <div className="mt-5 grid gap-2 text-sm font-semibold">
            {match.players.map((player) => (
              <span
                className="rounded-lg border border-white/10 bg-surface-container-low/60 px-3 py-2"
                key={player.id}
              >
                {player.name}
              </span>
            ))}
          </div>
        ) : null}
      </Card>

      {match ? (
        <Card className="border-secondary/25 bg-surface-container-lowest/85">
          <h2 className="font-h3 text-h3 text-primary">Entering the arena</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Your match is ready. Opening gameplay now...
          </p>
        </Card>
      ) : (
        <Card className="border-dashed border-secondary/30 bg-surface-container-lowest/80">
          <h2 className="font-h3 text-h3 text-primary">Gameplay coming next</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Gameplay for this mode is not migrated yet.
          </p>
        </Card>
      )}

      <div className="flex gap-3">
        <Link href="/arena/results">
          <Button variant="secondary">View stored result</Button>
        </Link>
        <Link href="/arena">
          <Button variant="ghost">Back to Arena</Button>
        </Link>
      </div>
    </section>
  );
}
