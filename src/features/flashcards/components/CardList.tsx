"use client";

import Link from "next/link";
import { Card } from "@/src/components/ui/Card";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { getCardBack, getCardFront } from "@/src/lib/api/flashcards";
import { useFlashcards } from "../hooks/useFlashcards";
import { CreateCardForm } from "./CreateCardForm";
import { FlashcardReview } from "./FlashcardReview";

function getDeckTitle(deck: { title?: string; name?: string } | null) {
  return deck?.title ?? deck?.name ?? "Flashcard deck";
}

export function CardList({ deckId }: { deckId: string }) {
  const { addCard, cards, deck, error, isLoading, isMutating, reload } =
    useFlashcards({ deckId });

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <Link
          className="inline-flex items-center gap-2 font-semibold text-secondary"
          href="/flashcards"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-base">
            arrow_back
          </span>
          All decks
        </Link>
        <h1 className="mt-4 font-h1 text-h1 text-primary">
          {getDeckTitle(deck)}
        </h1>
        <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
          Add manual cards and run a simple reveal-based review session.
        </p>
      </header>

      {isLoading ? <LoadingState message="Loading deck..." /> : null}
      {!isLoading && error ? (
        <ErrorState message={error} onRetry={reload} title="Deck unavailable" />
      ) : null}
      {!isLoading && !error ? (
        <div className="grid gap-6 lg:grid-cols-[360px_360px]">
            <CreateCardForm isSubmitting={isMutating} onCreate={addCard} />
            <FlashcardReview cards={cards} />
          </div>
      ) : null}
    </section>
  );
}
