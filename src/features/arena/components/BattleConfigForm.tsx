"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { Select } from "@/src/components/ui/Select";
import { useArenaConfig } from "../hooks/useArenaConfig";

export function BattleConfigForm() {
  const router = useRouter();
  const {
    chooseSubject,
    config,
    error,
    isLoadingOptions,
    queuePayload,
    subjects,
    filteredSubjects,
    availableTiers,
    availableDifficulties,
    setConfig,
  } = useArenaConfig();
  const [formError, setFormError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (config.matchType === "CUSTOM") {
      setFormError("Custom room setup is coming in the next Arena phase.");
      return;
    }

    if (!queuePayload) {
      setFormError("Choose match type, mode, and one subject before queueing.");
      return;
    }

    router.push("/arena/queue");
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Step 3
        </span>
        <h1 className="mt-2 font-h1 text-h1 text-primary">Configure match</h1>
        <p className="mt-3 text-body-lg text-on-surface-variant">
          Arena pre-release uses one subject per match. Topic preferences are
          kept behind the scenes while the demo flow stays focused.
        </p>
      </header>

      {isLoadingOptions ? <LoadingState message="Loading Arena options..." /> : null}
      {error ? <ErrorState message={error} title="Arena options unavailable" /> : null}

      <form
        className="grid gap-5 rounded-lg border border-outline-variant/70 bg-surface-container-lowest/85 p-5 shadow-[0_18px_45px_rgba(0,0,0,0.22)]"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Select
            label="Arena tier"
            onChange={(event) =>
              setConfig({ arenaTier: event.target.value as typeof config.arenaTier })
            }
            options={availableTiers.map((tier) => ({ label: tier, value: tier }))}
            value={config.arenaTier}
          />
          <Select
            label="Difficulty"
            onChange={(event) =>
              setConfig({ difficulty: event.target.value as typeof config.difficulty })
            }
            options={availableDifficulties.map((difficulty) => ({
              label: difficulty,
              value: difficulty,
            }))}
            value={config.difficulty}
          />
          <Select
            label="Subject"
            onChange={(event) => chooseSubject(event.target.value)}
            options={filteredSubjects.map((subject) => ({
              label: subject.name,
              value: subject.id,
            }))}
            placeholder="Choose one subject"
            required
            value={config.subjectId}
          />
          {config.mode !== "BATTLE_ROYALE" ? (
            <Select
              label="Question count"
              onChange={(event) =>
                setConfig({ totalQuestions: Number(event.target.value) })
              }
              options={[5, 10, 15, 20].map((count) => ({
                label: `${count} questions`,
                value: String(count),
              }))}
              value={String(config.totalQuestions)}
            />
          ) : null}
          <Select
            label="Seconds per question"
            onChange={(event) =>
              setConfig({ secondsPerQuestion: Number(event.target.value) })
            }
            options={[10, 15, 20, 30].map((seconds) => ({
              label: `${seconds} seconds`,
              value: String(seconds),
            }))}
            value={String(config.secondsPerQuestion)}
          />
        </div>

        {formError ? (
          <p className="text-sm font-semibold text-error">{formError}</p>
        ) : null}

        <div className="flex justify-between gap-3">
          <Link href="/arena/modes">
            <Button variant="ghost">Back</Button>
          </Link>
          <Button disabled={!queuePayload} type="submit">Join queue</Button>
        </div>
      </form>
    </section>
  );
}
