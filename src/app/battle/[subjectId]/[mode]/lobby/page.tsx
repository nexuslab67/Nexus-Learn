import { PlaceholderPage } from "@/components/PlaceholderPage";

type LobbyPageProps = {
  params: Promise<{
    subjectId: string;
    mode: string;
  }>;
};

export default async function MatchmakingLobbyPage({ params }: LobbyPageProps) {
  const resolvedParams = await params;

  return (
    <PlaceholderPage
      title="Matchmaking Lobby"
      legacyRoute="/battle/:subjectId/:mode/lobby"
      params={resolvedParams}
      description="Placeholder only. Lobby socket behavior remains in the existing Vite app for now."
    />
  );
}
