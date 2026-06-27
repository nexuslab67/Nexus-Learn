import { PlaceholderPage } from "@/components/PlaceholderPage";

type SummaryPageProps = {
  params: Promise<{
    subjectId: string;
  }>;
};

export default async function FlashClashSummaryPage({ params }: SummaryPageProps) {
  const resolvedParams = await params;

  return (
    <PlaceholderPage
      title="Flash Clash Summary"
      legacyRoute="/battle/:subjectId/flash_clash/summary"
      params={resolvedParams}
    />
  );
}
