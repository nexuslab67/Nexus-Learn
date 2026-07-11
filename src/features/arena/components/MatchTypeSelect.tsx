"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import type { ArenaMatchType } from "@/src/types/arena";
import { ARENA_MATCH_TYPES } from "../constants";
import { useArenaConfig } from "../hooks/useArenaConfig";

export function MatchTypeSelect() {
  const router = useRouter();
  const { chooseMatchType, config } = useArenaConfig();

  function handleSelect(matchType: ArenaMatchType) {
    chooseMatchType(matchType);
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Step 1
        </span>
        <h1 className="mt-2 font-h1 text-h1 text-primary">Choose match type</h1>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {ARENA_MATCH_TYPES.map((item) => {
          const selected = config.matchType === item.value;

          return (
            <button
              className="text-left"
              key={item.value}
              onClick={() => handleSelect(item.value)}
              type="button"
            >
              <Card
                className={`h-full transition-colors ${
                  selected
                    ? "border-secondary bg-primary-container text-white shadow-[0_0_30px_rgba(0,227,253,0.14)]"
                    : "hover:border-secondary hover:bg-surface-container-high"
                }`}
              >
                <h2 className={`font-h3 text-h3 ${selected ? "text-white" : "text-primary"}`}>
                  {item.label}
                </h2>
                <p
                  className={`mt-2 text-body-md ${
                    selected ? "text-on-primary-container" : "text-on-surface-variant"
                  }`}
                >
                  {item.description}
                </p>
              </Card>
            </button>
          );
        })}
      </div>

      {config.matchType === "CUSTOM" ? (
        <Card className="border-dashed border-secondary/30 bg-surface-container-lowest/80">
          <h2 className="font-h3 text-h3 text-primary">Custom room flow</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Create room and join room by code are coming in the next Arena phase.
          </p>
        </Card>
      ) : null}

      <div className="flex justify-between gap-3">
        <Link href="/arena">
          <Button variant="ghost">Back</Button>
        </Link>
        <Button
          disabled={!config.matchType}
          onClick={() => router.push("/arena/modes")}
        >
          Continue
        </Button>
      </div>
    </section>
  );
}
