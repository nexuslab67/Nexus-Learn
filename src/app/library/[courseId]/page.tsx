import { LibraryCoursePage } from "@/src/features/library/components/LibraryCoursePage";

type LibraryCourseRouteProps = {
  params: Promise<{
    courseId: string;
  }>;
};

export default async function LibraryCourseRoute({
  params,
}: LibraryCourseRouteProps) {
  const { courseId } = await params;

  return <LibraryCoursePage courseId={courseId} />;
}
