import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";

const modeLabels: Record<string, string> = {
  battle_royale: "Battle Royale",
  buzzer: "Buzzer",
  coop: "Co-op",
  coop_2v2: "Co-op 2v2",
  coop_3v3: "Co-op 3v3",
  coop_4v4: "Co-op 4v4",
  coop_5v5: "Co-op 5v5",
  flash_clash: "Flash Clash",
  pass_the_question: "Pass the Question",
  sprint: "Sprint",
  sprint_1v1: "Sprint Duel",
  sprint_grand_prix: "Sprint Grand Prix",
};

export const migratedModeGameRoutes: Record<string, string> = {
  battle_royale: "/arena/game/battle-royale",
  flash_clash: "/arena/game/flash-clash",
  sprint: "/arena/game/sprint-duel",
  sprint_1v1: "/arena/game/sprint-duel",
  sprint_grand_prix: "/arena/game/sprint-grand-prix",
};

export const migratedModes = new Set(Object.keys(migratedModeGameRoutes));

export function getModeLabel(mode?: string) {
  if (!mode) {
    return "this Battle mode";
  }

  return modeLabels[mode] ?? mode.replace(/_/g, " ");
}

export function BattleCompatibilityNotice({
  description,
  legacyRoute,
  mode,
  title = "Battle route moved to Arena",
}: {
  description?: string;
  legacyRoute: string;
  mode?: string;
  title?: string;
}) {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Battle compatibility
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-primary">{title}</h1>
        <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
          {description ??
            "The migrated pre-release Arena flow now lives under /arena. This old Battle route is kept only as a safe compatibility stop."}
        </p>
      </header>

      <Card className="border-secondary/25 bg-surface-container-lowest/85">
        <h2 className="font-h3 text-h3 text-primary">
          {getModeLabel(mode)}
        </h2>
        <p className="mt-2 text-body-md text-on-surface-variant">
          Use the Arena setup flow to choose a supported pre-release mode,
          configure a subject, and join matchmaking.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/arena">
            <Button>Go to Arena</Button>
          </Link>
          <Link href="/arena/modes">
            <Button variant="secondary">View modes</Button>
          </Link>
        </div>
      </Card>

      <Card className="border-dashed border-secondary/30 bg-surface-container-lowest/80">
        <h2 className="font-h3 text-h3 text-primary">Legacy route</h2>
        <code className="mt-2 block rounded border border-outline-variant/60 bg-surface-container-low px-3 py-2 text-sm font-bold text-primary">
          {legacyRoute}
        </code>
      </Card>
    </section>
  );
}

export function UnsupportedBattleModeNotice({
  legacyRoute,
  mode,
}: {
  legacyRoute: string;
  mode?: string;
}) {
  return (
    <BattleCompatibilityNotice
      description={`${getModeLabel(
        mode,
      )} is not part of the migrated pre-release Arena modes yet. It remains unavailable until its frontend and socket behavior are migrated intentionally.`}
      legacyRoute={legacyRoute}
      mode={mode}
      title="Battle mode unavailable in pre-release"
    />
  );
}
