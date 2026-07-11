"use client";

import { EmptyState } from "@/src/components/ui/EmptyState";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { useFlashcards } from "../hooks/useFlashcards";
import { CreateDeckForm } from "./CreateDeckForm";
import { DeckCard } from "./DeckCard";

export function DeckList() {
  const { addDeck, decks, error, isLoading, isMutating, reload } =
    useFlashcards();

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Flashcards
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-primary">Review decks</h1>
        <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
          Create manual decks and review cards while the migrated CBT and Arena
          saving flows are still being wired in.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <CreateDeckForm isSubmitting={isMutating} onCreate={addDeck} />

        <div>
          {isLoading ? <LoadingState message="Loading your decks..." /> : null}
          {!isLoading && error ? (
            <ErrorState message={error} onRetry={reload} title="Decks unavailable" />
          ) : null}
          {!isLoading && !error && decks.length === 0 ? (
            <EmptyState
              message="Create your first deck to start reviewing."
              title="No flashcard decks yet"
            />
          ) : null}
          {!isLoading && !error && decks.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {decks.map((deck) => (
                <DeckCard deck={deck} key={deck.id} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
