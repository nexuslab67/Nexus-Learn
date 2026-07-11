"use client";

import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import type { LibraryCourse } from "@/src/lib/api/library";
import { useLibrary } from "../hooks/useLibrary";

function getCourseTopics(course: LibraryCourse) {
  return course.topics?.slice(0, 3) ?? [];
}

function formatPrice(course: LibraryCourse) {
  if (course.isFree || course.price === "0" || course.price === 0) {
    return "Free";
  }

  return "Paid";
}

export function LibraryPage() {
  const {
    courses,
    enrollingCourseId,
    enrollmentMessages,
    error,
    isLoading,
    topicCount,
    user,
    enroll,
    retry,
  } = useLibrary();

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          My Library
        </span>
        <div className="mt-3 grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
          <div>
            <h1 className="font-h1 text-h1 text-primary">
              Welcome back, {user?.name ?? "learner"}.
            </h1>
            <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
              Browse published course tracks and add supported courses to your
              library. Course outlines can be viewed where the backend exposes
              syllabus data; progress tracking and playback remain unavailable.
            </p>
          </div>
          <Card className="border-secondary/30 bg-primary-container text-white shadow-[0_0_35px_rgba(0,227,253,0.12)]">
            <span className="font-label-sm text-label-sm text-secondary-container">
              Available now
            </span>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <p className="font-h2 text-h2 text-white">{courses.length}</p>
                <p className="text-sm text-on-primary-container">Courses</p>
              </div>
              <div>
                <p className="font-h2 text-h2 text-white">{topicCount}</p>
                <p className="text-sm text-on-primary-container">Topics</p>
              </div>
            </div>
          </Card>
        </div>
      </header>

      {isLoading ? (
        <Card>
          <LoadingState message="Loading Library courses..." />
        </Card>
      ) : error ? (
        <ErrorState message={error} onRetry={retry} title="Library unavailable" />
      ) : courses.length === 0 ? (
        <EmptyState
          message="Published course tracks will appear here once they are available."
          title="No Library courses yet"
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => {
            const topics = getCourseTopics(course);
            const enrollmentMessage = enrollmentMessages[course.id];

            return (
              <Card className="flex h-full flex-col transition-colors hover:border-secondary/50" key={course.id}>
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded border border-outline-variant/50 bg-surface-container px-2 py-1 text-xs font-bold uppercase text-primary">
                    {course.code}
                  </span>
                  <span className="rounded-full border border-secondary/20 bg-surface-container-low px-3 py-1 text-xs font-bold text-secondary">
                    {formatPrice(course)}
                  </span>
                </div>

                <h2 className="mt-5 font-h3 text-h3 text-primary">
                  {course.title}
                </h2>
                <p className="mt-2 line-clamp-4 text-body-md text-on-surface-variant">
                  {course.description ??
                    "Course details are still being prepared for this track."}
                </p>

                {topics.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {topics.map((topic) => (
                      <span
                        className="rounded-full border border-outline-variant/50 bg-surface-container-low px-3 py-1 text-xs font-semibold text-primary"
                        key={topic.id}
                      >
                        {topic.name}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-5 text-sm text-on-surface-variant">
                    Topic tags are not available yet.
                  </p>
                )}

                {enrollmentMessage ? (
                  <p className="mt-4 text-sm font-semibold text-secondary">
                    {enrollmentMessage}
                  </p>
                ) : null}

                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <Link href={`/library/${course.id}`}>
                    <Button>View details</Button>
                  </Link>
                  <Button
                    isLoading={enrollingCourseId === course.id}
                    onClick={() => enroll(course)}
                    variant="secondary"
                  >
                    Add to Library
                  </Button>
                  <Link href="/arena">
                    <Button variant="ghost">Practice in Arena</Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
