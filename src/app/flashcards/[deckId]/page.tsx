import { CardList } from "@/src/features/flashcards/components/CardList";

type FlashcardDeckPageProps = {
  params: Promise<{
    deckId: string;
  }>;
};

export default async function FlashcardDeckPage({
  params,
}: FlashcardDeckPageProps) {
  const { deckId } = await params;

  return <CardList deckId={deckId} />;
}
