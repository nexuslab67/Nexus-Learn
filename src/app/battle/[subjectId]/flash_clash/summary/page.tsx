import { redirect } from "next/navigation";

type SummaryPageProps = {
  params: Promise<{
    subjectId: string;
  }>;
};

export default async function FlashClashSummaryPage({ params }: SummaryPageProps) {
  await params;
  redirect("/arena/results");
}
