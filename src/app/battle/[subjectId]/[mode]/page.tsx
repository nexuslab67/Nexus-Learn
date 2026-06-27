import { PlaceholderPage } from "@/components/PlaceholderPage";

type PresetPageProps = {
  params: Promise<{
    subjectId: string;
    mode: string;
  }>;
};

export default async function BattlePresetPage({ params }: PresetPageProps) {
  const resolvedParams = await params;

  return (
    <PlaceholderPage
      title="Battle Preset Select"
      legacyRoute="/battle/:subjectId/:mode"
      params={resolvedParams}
    />
  );
}
