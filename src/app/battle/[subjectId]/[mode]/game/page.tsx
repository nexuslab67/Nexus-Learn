import { redirect } from "next/navigation";
import {
  migratedModeGameRoutes,
  UnsupportedBattleModeNotice,
} from "../../../BattleCompatibilityNotice";

type GamePageProps = {
  params: Promise<{
    subjectId: string;
    mode: string;
  }>;
};

export default async function BattleGamePage({ params }: GamePageProps) {
  const resolvedParams = await params;
  const { mode, subjectId } = resolvedParams;
  const migratedGameRoute = migratedModeGameRoutes[mode];

  if (migratedGameRoute) {
    redirect(migratedGameRoute);
  }

  return (
    <UnsupportedBattleModeNotice
      legacyRoute={`/battle/${subjectId}/${mode}/game`}
      mode={mode}
    />
  );
}
