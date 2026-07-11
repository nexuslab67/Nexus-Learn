import Link from "next/link";
import { Card } from "@/src/components/ui/Card";
import type { FlashcardDeck } from "@/src/types/flashcards";

function getDeckTitle(deck: FlashcardDeck) {
  return deck.title ?? deck.name ?? "Untitled deck";
}

export function DeckCard({ deck }: { deck: FlashcardDeck }) {
  const cardCount = deck._count?.cards;

  return (
    <Link className="group block h-full" href={`/flashcards/${deck.id}`}>
      <Card className="flex h-full flex-col justify-between transition-all group-hover:-translate-y-1 group-hover:border-secondary/50">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary-container text-on-secondary-container shadow-[0_0_18px_rgba(0,227,253,0.22)]">
              <span
                aria-hidden="true"
                className="material-symbols-outlined"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                style
              </span>
            </div>
            <span className="rounded-full border border-secondary/20 bg-surface-container-low px-3 py-1 text-xs font-bold text-secondary">
              {typeof cardCount === "number" ? `${cardCount} cards` : "Deck"}
            </span>
          </div>
          <h2 className="mt-6 font-h3 text-h3 text-primary">
            {getDeckTitle(deck)}
          </h2>
          {deck.description ? (
            <p className="mt-2 line-clamp-3 text-body-md text-on-surface-variant">
              {deck.description}
            </p>
          ) : (
            <p className="mt-2 text-body-md text-on-surface-variant">
              Manual review deck.
            </p>
          )}
        </div>
        <div className="mt-6 inline-flex items-center gap-2 font-semibold text-secondary">
          Open deck
          <span aria-hidden="true" className="material-symbols-outlined text-base">
            arrow_forward
          </span>
        </div>
      </Card>
    </Link>
  );
}
