"use client";

import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { useLibraryCourse } from "../hooks/useLibraryCourse";

function formatPrice(isFree?: boolean, price?: string | number) {
  if (isFree || price === 0 || price === "0") {
    return "Free";
  }

  return "Paid";
}

export function LibraryCoursePage({ courseId }: { courseId: string }) {
  const {
    course,
    error,
    isLoading,
    modules,
    resources,
    syllabusResourceCount,
    retry,
  } = useLibraryCourse(courseId);

  if (isLoading) {
    return (
      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 md:px-8">
        <Card>
          <LoadingState message="Loading course details..." />
        </Card>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
        <ErrorState message={error} onRetry={retry} title="Course unavailable" />
        <Link href="/library">
          <Button variant="secondary">Back to Library</Button>
        </Link>
      </section>
    );
  }

  if (!course) {
    return (
      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
        <EmptyState
          action={
            <Link href="/library">
              <Button variant="secondary">Back to Library</Button>
            </Link>
          }
          message="This course was not returned by the published course API."
          title="Course not found"
        />
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          {course.code}
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-primary">{course.title}</h1>
        <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
          {course.description ??
            "Course details are still being prepared for this track."}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-secondary/20 bg-surface-container-low px-3 py-1 text-xs font-bold text-secondary">
            {formatPrice(course.isFree, course.price)}
          </span>
          <span className="rounded-full border border-outline-variant/50 bg-surface-container-low px-3 py-1 text-xs font-bold text-primary">
            {modules.length} modules
          </span>
          <span className="rounded-full border border-outline-variant/50 bg-surface-container-low px-3 py-1 text-xs font-bold text-primary">
            {syllabusResourceCount || resources.length} resources
          </span>
        </div>
      </header>

      <Card>
        <h2 className="font-h3 text-h3 text-primary">Syllabus</h2>
        {modules.length === 0 ? (
          <p className="mt-2 text-body-md text-on-surface-variant">
            No module outline is available for this course yet.
          </p>
        ) : (
          <div className="mt-4 grid gap-4">
            {modules.map((module) => (
              <div
                className="rounded-lg border border-outline-variant/70 bg-surface-container-lowest/80 p-4"
                key={module.id}
              >
                <p className="font-label-sm text-label-sm text-secondary">
                  Module {module.order}
                </p>
                <h3 className="mt-2 font-h3 text-h3 text-primary">
                  {module.title}
                </h3>
                {module.resources?.length ? (
                  <div className="mt-4 grid gap-2">
                    {module.resources.map((resource) => (
                      <div
                        className="flex flex-wrap items-center justify-between gap-3 rounded border border-outline-variant/50 bg-surface-container-low px-3 py-2"
                        key={resource.id}
                      >
                        <span className="font-semibold text-primary">
                          {resource.title}
                        </span>
                        <span className="text-sm text-on-surface-variant">
                          {resource.type}
                          {resource.isFreePreview ? " - preview" : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-body-md text-on-surface-variant">
                    No resources are listed in this module yet.
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <h2 className="font-h3 text-h3 text-primary">Resource access</h2>
        {resources.length === 0 ? (
          <p className="mt-2 text-body-md text-on-surface-variant">
            No resource access metadata was returned for this course yet.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {resources.map((resource) => (
              <div
                className="rounded-lg border border-outline-variant/70 bg-surface-container-lowest/80 p-4"
                key={resource.id}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-primary">{resource.title}</h3>
                  <span className="rounded-full border border-secondary/20 bg-surface-container-low px-2 py-1 text-xs font-bold text-secondary">
                    {resource.isLocked ? "Locked" : "Available"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-on-surface-variant">
                  {resource.type}
                  {resource.isFreePreview ? " - free preview" : ""}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card className="border-dashed">
        <h2 className="font-h3 text-h3 text-primary">
          Playback and progress are coming later
        </h2>
        <p className="mt-2 text-body-md text-on-surface-variant">
          This page uses confirmed syllabus and resource-list endpoints only.
          Per-user progress, continue-learning state, and full resource playback
          remain unavailable until their backend contracts are verified.
        </p>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link href="/library">
          <Button variant="secondary">Back to Library</Button>
        </Link>
        <Link href="/arena">
          <Button variant="ghost">Practice in Arena</Button>
        </Link>
      </div>
    </section>
  );
}
