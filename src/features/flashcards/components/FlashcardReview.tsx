"use client";

import { useEffect, useState } from "react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { getCardBack, getCardFront } from "@/src/lib/api/flashcards";
import type { Flashcard } from "@/src/types/flashcards";

export function FlashcardReview({ cards }: { cards: Flashcard[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [direction, setDirection] = useState<"next" | "previous" | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setShowAnswer(false);
  }, [cards.length]);

  if (cards.length === 0) {
    return null;
  }

  const activeCard = cards[activeIndex];

  function goToNextCard() {
    if (activeIndex >= cards.length - 1 || direction) return;
    setDirection("next");
    setActiveIndex((currentIndex) => currentIndex + 1);
    setShowAnswer(false);
    window.setTimeout(() => setDirection(null), 250);
  }

  function goToPreviousCard() {
    if (activeIndex <= 0 || direction) return;
    setDirection("previous");
    setActiveIndex((currentIndex) => currentIndex - 1);
    setShowAnswer(false);
    window.setTimeout(() => setDirection(null), 250);
  }

  return (
    <Card className="border-secondary/30 bg-primary-container text-white shadow-[0_0_35px_rgba(0,227,253,0.12)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="font-label-sm text-label-sm text-secondary-container">
            Review mode
          </span>
          <h2 className="mt-1 font-h3 text-h3 text-white">
            Card {activeIndex + 1} of {cards.length}
          </h2>
        </div>
        <span className="material-symbols-outlined text-secondary-container">
          style
        </span>
      </div>

      <div className="relative mt-8 min-h-64 [perspective:1200px] before:absolute before:inset-2 before:translate-y-4 before:rotate-2 before:rounded-xl before:border before:border-secondary/15 before:bg-surface-container/60 after:absolute after:inset-4 after:translate-y-7 after:-rotate-2 after:rounded-xl after:border after:border-outline-variant/40 after:bg-surface-container-low/50">
        <div className={`relative z-10 min-h-64 transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${showAnswer ? "[transform:rotateY(180deg)]" : ""} ${direction === "next" ? "animate-card-next" : direction === "previous" ? "animate-card-previous" : ""}`}>
          <div className="absolute inset-0 rounded-xl border border-secondary/25 bg-surface-container-low p-6 shadow-2xl [backface-visibility:hidden]"><p className="text-sm font-bold uppercase text-secondary">Question</p><p className="mt-5 text-body-lg text-white">{getCardFront(activeCard)}</p></div>
          <div className="absolute inset-0 rounded-xl border border-primary/40 bg-primary-container p-6 shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]"><p className="text-sm font-bold uppercase text-secondary-container">Answer</p><p className="mt-5 text-body-lg text-white">{getCardBack(activeCard)}</p></div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" disabled={activeIndex === 0 || Boolean(direction)} onClick={goToPreviousCard} variant="ghost">
          ← Previous
        </Button>
        <Button
          className="flex-1"
          onClick={() => setShowAnswer((current) => !current)}
          variant="secondary"
        >
          {showAnswer ? "Show question" : "Reveal answer"}
        </Button>
        <Button className="flex-1" disabled={activeIndex === cards.length - 1 || Boolean(direction)} onClick={goToNextCard} variant="ghost">
          Next →
        </Button>
      </div>
    </Card>
  );
}
