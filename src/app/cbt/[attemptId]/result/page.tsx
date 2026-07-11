import { CbtResult } from "@/src/features/cbt/components/CbtResult";

type CbtResultPageProps = {
  params: Promise<{
    attemptId: string;
  }>;
};

export default async function CbtResultPage({ params }: CbtResultPageProps) {
  const { attemptId } = await params;

  return <CbtResult attemptId={attemptId} />;
}
