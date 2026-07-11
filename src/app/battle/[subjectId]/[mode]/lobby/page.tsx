import { redirect } from "next/navigation";
import {
  migratedModes,
  UnsupportedBattleModeNotice,
} from "../../../BattleCompatibilityNotice";

type LobbyPageProps = {
  params: Promise<{
    subjectId: string;
    mode: string;
  }>;
};

export default async function MatchmakingLobbyPage({ params }: LobbyPageProps) {
  const resolvedParams = await params;
  const { mode, subjectId } = resolvedParams;

  if (migratedModes.has(mode)) {
    redirect("/arena/lobby");
  }

  return (
    <UnsupportedBattleModeNotice
      legacyRoute={`/battle/${subjectId}/${mode}/lobby`}
      mode={mode}
    />
  );
}
