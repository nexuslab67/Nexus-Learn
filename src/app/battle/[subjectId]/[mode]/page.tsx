import { redirect } from "next/navigation";
import {
  migratedModes,
  UnsupportedBattleModeNotice,
} from "../../BattleCompatibilityNotice";

type PresetPageProps = {
  params: Promise<{
    subjectId: string;
    mode: string;
  }>;
};

export default async function BattlePresetPage({ params }: PresetPageProps) {
  const resolvedParams = await params;
  const { mode, subjectId } = resolvedParams;

  if (migratedModes.has(mode)) {
    redirect("/arena/modes");
  }

  return (
    <UnsupportedBattleModeNotice
      legacyRoute={`/battle/${subjectId}/${mode}`}
      mode={mode}
    />
  );
}
