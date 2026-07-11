import { redirect } from "next/navigation";

type SubjectPageProps = {
  params: Promise<{
    subjectId: string;
  }>;
};

export default async function BattleHubPage({ params }: SubjectPageProps) {
  await params;
  redirect("/arena");
}
