import { PlaceholderPage } from "@/components/PlaceholderPage";

type SubjectPageProps = {
  params: Promise<{
    subjectId: string;
  }>;
};

export default async function BattleHubPage({ params }: SubjectPageProps) {
  const resolvedParams = await params;

  return (
    <PlaceholderPage
      title="Battle Hub"
      legacyRoute="/battle/:subjectId"
      params={resolvedParams}
    />
  );
}
