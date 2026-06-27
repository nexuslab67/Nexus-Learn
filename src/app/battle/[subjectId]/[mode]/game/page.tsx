import { PlaceholderPage } from "@/components/PlaceholderPage";

type GamePageProps = {
  params: Promise<{
    subjectId: string;
    mode: string;
  }>;
};

export default async function BattleGamePage({ params }: GamePageProps) {
  const resolvedParams = await params;

  return (
    <PlaceholderPage
      title="Battle Game"
      legacyRoute="/battle/:subjectId/:mode/game"
      params={resolvedParams}
      description="Placeholder only. Active battle and socket gameplay logic has not been touched."
    />
  );
}
