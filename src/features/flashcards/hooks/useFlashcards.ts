"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createFlashcard,
  createFlashcardDeck,
  getDeckFlashcards,
  getFlashcardDeck,
  getFlashcardDecks,
} from "@/src/lib/api/flashcards";
import type {
  CreateDeckInput,
  CreateFlashcardInput,
  Flashcard,
  FlashcardDeck,
} from "@/src/types/flashcards";

interface UseFlashcardsOptions {
  deckId?: string;
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unable to load flashcards. Please try again.";
}

export function useFlashcards(options: UseFlashcardsOptions = {}) {
  const { deckId } = options;
  const [decks, setDecks] = useState<FlashcardDeck[]>([]);
  const [deck, setDeck] = useState<FlashcardDeck | null>(null);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDecks = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getFlashcardDecks();
      setDecks(response.data.decks);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadDeck = useCallback(async (nextDeckId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const [deckResponse, cardsResponse] = await Promise.all([
        getFlashcardDeck(nextDeckId),
        getDeckFlashcards(nextDeckId),
      ]);

      setDeck(deckResponse.data.deck);
      setCards(cardsResponse.data.flashcards);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addDeck = useCallback(async (input: CreateDeckInput) => {
    setIsMutating(true);
    setError(null);

    try {
      const response = await createFlashcardDeck(input);
      setDecks((currentDecks) => [response.data.deck, ...currentDecks]);
      return response.data.deck;
    } catch (caughtError) {
      const message = getErrorMessage(caughtError);
      setError(message);
      throw new Error(message);
    } finally {
      setIsMutating(false);
    }
  }, []);

  const addCard = useCallback(
    async (input: CreateFlashcardInput) => {
      if (!deckId) {
        throw new Error("A deck ID is required to create a flashcard.");
      }

      setIsMutating(true);
      setError(null);

      try {
        const response = await createFlashcard(deckId, input);
        setCards((currentCards) => [...currentCards, response.data.flashcard]);
        return response.data.flashcard;
      } catch (caughtError) {
        const message = getErrorMessage(caughtError);
        setError(message);
        throw new Error(message);
      } finally {
        setIsMutating(false);
      }
    },
    [deckId],
  );

  useEffect(() => {
    if (deckId) {
      void loadDeck(deckId);
      return;
    }

    void loadDecks();
  }, [deckId, loadDeck, loadDecks]);

  return {
    cards,
    deck,
    decks,
    error,
    isLoading,
    isMutating,
    addCard,
    addDeck,
    reload: deckId ? () => loadDeck(deckId) : loadDecks,
  };
}
