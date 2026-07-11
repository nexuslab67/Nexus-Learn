"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { getLibraryCourses, type LibraryCourse } from "@/src/lib/api/library";
import { getActiveSubjects, type Subject } from "@/src/lib/api/subjects";
import { cachedRequest } from "@/src/lib/client-cache";

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Explore data could not be loaded.";
}

function formatPrice(course: LibraryCourse) {
  if (course.isFree || course.price === 0 || course.price === "0") {
    return "Free";
  }

  return "Paid";
}

export function ExplorePage() {
  const [courses, setCourses] = useState<LibraryCourse[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadExploreData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [coursesResponse, subjectsResponse] = await Promise.all([
        cachedRequest("library:courses", getLibraryCourses),
        cachedRequest("explore:subjects", getActiveSubjects),
      ]);

      setCourses(coursesResponse.data.courses);
      setSubjects(subjectsResponse.data.subjects);
    } catch (caughtError) {
      setCourses([]);
      setSubjects([]);
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadExploreData();
  }, [loadExploreData]);

  const topicCount = useMemo(
    () =>
      subjects.reduce(
        (total, subject) => total + (subject.topics?.length ?? 0),
        0,
      ),
    [subjects],
  );

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Explore
        </span>
        <div className="mt-3 grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
          <div>
            <h1 className="font-h1 text-h1 text-primary">
              Discover what is available
            </h1>
            <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
              Browse published courses and active subjects from the migrated API
              layer. Search, filters, tutor discovery, and richer catalog
              ranking are still pre-release work.
            </p>
          </div>
          <Card className="border-secondary/30 bg-primary-container text-white shadow-[0_0_35px_rgba(0,227,253,0.12)]">
            <span className="font-label-sm text-label-sm text-secondary-container">
              API-backed
            </span>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div>
                <p className="font-h3 text-h3 text-white">{courses.length}</p>
                <p className="text-xs text-on-primary-container">Courses</p>
              </div>
              <div>
                <p className="font-h3 text-h3 text-white">{subjects.length}</p>
                <p className="text-xs text-on-primary-container">Subjects</p>
              </div>
              <div>
                <p className="font-h3 text-h3 text-white">{topicCount}</p>
                <p className="text-xs text-on-primary-container">Topics</p>
              </div>
            </div>
          </Card>
        </div>
      </header>

      {isLoading ? (
        <Card>
          <LoadingState message="Loading Explore data..." />
        </Card>
      ) : error ? (
        <ErrorState
          message={error}
          onRetry={loadExploreData}
          title="Explore unavailable"
        />
      ) : courses.length === 0 && subjects.length === 0 ? (
        <EmptyState
          action={
            <Link href="/library">
              <Button variant="secondary">Open Library</Button>
            </Link>
          }
          message="Courses and subjects will appear here once they are published."
          title="Nothing to explore yet"
        />
      ) : (
        <>
          <section>
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-h2 text-h2 text-primary">Published courses</h2>
              <Link href="/library">
                <Button variant="ghost">Library</Button>
              </Link>
            </div>
            {courses.length === 0 ? (
              <EmptyState
                className="mt-4"
                message="No published course tracks were returned by the API."
                title="No courses yet"
              />
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {courses.slice(0, 6).map((course) => (
                  <Card className="flex h-full flex-col transition-colors hover:border-secondary/50" key={course.id}>
                    <div className="flex items-start justify-between gap-4">
                      <span className="rounded border border-outline-variant/50 bg-surface-container px-2 py-1 text-xs font-bold uppercase text-primary">
                        {course.code}
                      </span>
                      <span className="rounded-full border border-secondary/20 bg-surface-container-low px-3 py-1 text-xs font-bold text-secondary">
                        {formatPrice(course)}
                      </span>
                    </div>
                    <h3 className="mt-5 font-h3 text-h3 text-primary">
                      {course.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-body-md text-on-surface-variant">
                      {course.description ??
                        "Course details are still being prepared."}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {course.topics?.slice(0, 3).map((topic) => (
                        <span
                          className="rounded-full border border-outline-variant/50 bg-surface-container-low px-3 py-1 text-xs font-semibold text-primary"
                          key={topic.id}
                        >
                          {topic.name}
                        </span>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="font-h2 text-h2 text-primary">Active subjects</h2>
            {subjects.length === 0 ? (
              <EmptyState
                className="mt-4"
                message="No active subjects were returned by the API."
                title="No subjects yet"
              />
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {subjects.map((subject) => (
                  <Card className="transition-colors hover:border-secondary/50" key={subject.id}>
                    <h3 className="font-h3 text-h3 text-primary">
                      {subject.name}
                    </h3>
                    <p className="mt-2 text-body-md text-on-surface-variant">
                      {subject.description ??
                        "Subject details are still being prepared."}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-secondary">
                      {subject.topics?.length ?? 0} topics
                    </p>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </section>
  );
}
