import { CbtAttemptRunner } from "@/src/features/cbt/components/CbtAttemptRunner";

export default async function CbtAttemptPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;

  return <CbtAttemptRunner attemptId={attemptId} />;
}
