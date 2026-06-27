import { PlaceholderPage } from "@/components/PlaceholderPage";

type QueuePageProps = {
  params: Promise<{
    subjectId: string;
    mode: string;
  }>;
};

export default async function MatchmakingQueuePage({ params }: QueuePageProps) {
  const resolvedParams = await params;

  return (
    <PlaceholderPage
      title="Matchmaking Queue"
      legacyRoute="/battle/:subjectId/:mode/queue"
      params={resolvedParams}
      description="Placeholder only. Battle matchmaking socket behavior remains in the existing Vite app for now."
    />
  );
}
