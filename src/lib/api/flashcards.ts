import { apiClient } from "./client";
import type {
  CreateDeckInput,
  CreateFlashcardInput,
  Flashcard,
  FlashcardDeck,
} from "@/src/types/flashcards";

type DecksResponse = { data: { decks: FlashcardDeck[] } };
type DeckResponse = { data: { deck: FlashcardDeck } };
type FlashcardsResponse = { data: { flashcards: Flashcard[] } };
type FlashcardResponse = { data: { flashcard: Flashcard } };

export function getCardFront(card: Flashcard) {
  return card.front ?? card.question ?? "";
}

export function getCardBack(card: Flashcard) {
  return card.back ?? card.answer ?? "";
}

function normalizeFlashcard(card: Flashcard): Flashcard {
  return {
    ...card,
    front: getCardFront(card),
    back: getCardBack(card),
  };
}

function normalizeDeck(deck: FlashcardDeck): FlashcardDeck {
  return {
    ...deck,
    title: deck.title ?? deck.name,
  };
}

export function getFlashcardDecks() {
  return apiClient.get<DecksResponse>("/flashcards/decks").then((response) => ({
    ...response,
    data: {
      ...response.data,
      decks: response.data.decks.map(normalizeDeck),
    },
  }));
}

export function getFlashcardDeck(deckId: string) {
  return apiClient
    .get<DeckResponse>(`/flashcards/decks/${deckId}`)
    .then((response) => ({
      ...response,
      data: {
        ...response.data,
        deck: normalizeDeck(response.data.deck),
      },
    }));
}

export function createFlashcardDeck(input: CreateDeckInput) {
  const body = {
    name: input.name ?? input.title,
    description: input.description,
    subjectId: input.subjectId,
  };

  return apiClient
    .post<DeckResponse>("/flashcards/decks", body)
    .then((response) => ({
      ...response,
      data: {
        ...response.data,
        deck: normalizeDeck(response.data.deck),
      },
    }));
}

export function updateFlashcardDeck(
  deckId: string,
  input: Partial<CreateDeckInput>,
) {
  const body = {
    name: input.name ?? input.title,
    description: input.description,
  };

  return apiClient
    .patch<DeckResponse>(`/flashcards/decks/${deckId}`, body)
    .then((response) => ({
      ...response,
      data: {
        ...response.data,
        deck: normalizeDeck(response.data.deck),
      },
    }));
}

export function deleteFlashcardDeck(deckId: string) {
  return apiClient
    .delete<DeckResponse>(`/flashcards/decks/${deckId}`)
    .then((response) => ({
      ...response,
      data: {
        ...response.data,
        deck: normalizeDeck(response.data.deck),
      },
    }));
}

export function getDeckFlashcards(deckId: string) {
  return apiClient
    .get<FlashcardsResponse>(`/flashcards/decks/${deckId}/cards`)
    .then((response) => ({
      ...response,
      data: {
        ...response.data,
        flashcards: response.data.flashcards.map(normalizeFlashcard),
      },
    }));
}

export function createFlashcard(deckId: string, input: CreateFlashcardInput) {
  const body = {
    question: input.front,
    answer: input.back,
  };

  return apiClient
    .post<FlashcardResponse>(`/flashcards/decks/${deckId}/cards`, body)
    .then((response) => ({
      ...response,
      data: {
        ...response.data,
        flashcard: normalizeFlashcard(response.data.flashcard),
      },
    }));
}

export function updateFlashcard(
  cardId: string,
  input: Partial<CreateFlashcardInput>,
) {
  const body = {
    question: input.front,
    answer: input.back,
  };

  return apiClient
    .patch<FlashcardResponse>(`/flashcards/${cardId}`, body)
    .then((response) => ({
      ...response,
      data: {
        ...response.data,
        flashcard: normalizeFlashcard(response.data.flashcard),
      },
    }));
}

export function deleteFlashcard(cardId: string) {
  return apiClient
    .delete<FlashcardResponse>(`/flashcards/${cardId}`)
    .then((response) => ({
      ...response,
      data: {
        ...response.data,
        flashcard: normalizeFlashcard(response.data.flashcard),
      },
    }));
}

export function saveQuestionsAsFlashcards(input: {
  deckId: string;
  questionIds: string[];
  sourceType: "CBT" | "ARENA";
}) {
  return apiClient.post<FlashcardsResponse>("/flashcards/save-question", input);
}
