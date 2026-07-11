import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";

const focusItems = [
  ["Pre-release modes", "Flash Clash, Sprint Duel, Sprint Grand Prix, and Battle Royale."],
  ["One subject", "Arena matchmaking uses one subject per match."],
  ["Topics optional", "Topics guide question selection; they are not matchmaking identity."],
];

export function ArenaLanding() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="overflow-hidden rounded-xl border border-secondary/30 bg-primary-container p-6 text-white shadow-[0_0_45px_rgba(0,227,253,0.14)]">
        <span className="font-label-sm text-label-sm text-secondary-container">
          Arena foundation
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-white">Enter the Arena</h1>
        <p className="mt-3 max-w-3xl text-body-lg text-on-primary-container">
          Configure a pre-release match, join public matchmaking, and play
          Flash Clash, Sprint Duel, Sprint Grand Prix, or Battle Royale.
        </p>
        <div className="mt-6">
          <Link href="/arena/match-type">
            <Button variant="secondary">Start Arena setup</Button>
          </Link>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {focusItems.map(([title, description]) => (
          <Card className="transition-colors hover:border-secondary/50" key={title}>
            <h2 className="font-h3 text-h3 text-primary">{title}</h2>
            <p className="mt-2 text-body-md text-on-surface-variant">
              {description}
            </p>
          </Card>
        ))}
      </div>

      <Card className="border-dashed border-secondary/30 bg-surface-container-lowest/80">
        <h2 className="font-h3 text-h3 text-primary">Custom matches</h2>
        <p className="mt-2 text-body-md text-on-surface-variant">
          Create-room, join-by-code, and unsupported legacy modes remain
          unavailable until their socket behavior is migrated intentionally.
        </p>
      </Card>
    </section>
  );
}
