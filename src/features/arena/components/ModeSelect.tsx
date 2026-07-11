"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import type { ArenaMode } from "@/src/types/arena";
import { ARENA_MODES } from "../constants";
import { useArenaConfig } from "../hooks/useArenaConfig";

export function ModeSelect() {
  const router = useRouter();
  const { chooseMode, config } = useArenaConfig();

  function handleSelect(mode: ArenaMode) {
    chooseMode(mode);
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Step 2
        </span>
        <h1 className="mt-2 font-h1 text-h1 text-primary">Choose mode</h1>
        <p className="mt-3 text-body-lg text-on-surface-variant">
          Only pre-release modes are shown here.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {ARENA_MODES.map((mode) => {
          const selected = config.mode === mode.value;

          return (
            <button
              className="text-left"
              key={mode.value}
              onClick={() => handleSelect(mode.value)}
              type="button"
            >
              <Card
                className={`h-full transition-colors ${
                  selected
                    ? "border-secondary bg-primary-container text-white shadow-[0_0_30px_rgba(0,227,253,0.14)]"
                    : "hover:border-secondary hover:bg-surface-container-high"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`material-symbols-outlined rounded-lg p-2 ${
                      selected
                        ? "bg-secondary-container text-on-secondary-container shadow-[0_0_18px_rgba(0,227,253,0.22)]"
                        : "bg-surface-container text-secondary"
                    }`}
                  >
                    {mode.icon}
                  </span>
                  <div>
                    <h2 className={`font-h3 text-h3 ${selected ? "text-white" : "text-primary"}`}>
                      {mode.label}
                    </h2>
                    <p
                      className={`mt-2 text-body-md ${
                        selected ? "text-on-primary-container" : "text-on-surface-variant"
                      }`}
                    >
                      {mode.description}
                    </p>
                  </div>
                </div>
              </Card>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between gap-3">
        <Link href="/arena/match-type">
          <Button variant="ghost">Back</Button>
        </Link>
        <Button disabled={!config.mode} onClick={() => router.push("/arena/config")}>
          Continue
        </Button>
      </div>
    </section>
  );
}
