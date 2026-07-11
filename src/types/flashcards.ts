export interface FlashcardDeck {
  id: string;
  title?: string;
  name?: string;
  description?: string | null;
  subjectId?: string | null;
  createdAt?: string;
  updatedAt?: string;
  _count?: {
    cards?: number;
  };
}

export interface Flashcard {
  id: string;
  deckId: string;
  front?: string;
  back?: string;
  question?: string;
  answer?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateDeckInput {
  title?: string;
  name?: string;
  description?: string;
  subjectId?: string | null;
}

export interface CreateFlashcardInput {
  front: string;
  back: string;
}
