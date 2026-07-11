import { redirect } from "next/navigation";
import {
  migratedModes,
  UnsupportedBattleModeNotice,
} from "../../../BattleCompatibilityNotice";

type QueuePageProps = {
  params: Promise<{
    subjectId: string;
    mode: string;
  }>;
};

export default async function MatchmakingQueuePage({ params }: QueuePageProps) {
  const resolvedParams = await params;
  const { mode, subjectId } = resolvedParams;

  if (migratedModes.has(mode)) {
    redirect("/arena/queue");
  }

  return (
    <UnsupportedBattleModeNotice
      legacyRoute={`/battle/${subjectId}/${mode}/queue`}
      mode={mode}
    />
  );
}
