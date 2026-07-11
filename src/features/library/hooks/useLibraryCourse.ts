"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getLibraryCourses,
  getLibraryCourseResources,
  getLibraryCourseSyllabus,
  type LibraryCourse,
  type LibraryResource,
  type LibrarySyllabus,
} from "@/src/lib/api/library";
import { cachedRequest } from "@/src/lib/client-cache";

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Course details could not be loaded.";
}

export function useLibraryCourse(courseId: string) {
  const [course, setCourse] = useState<LibraryCourse | null>(null);
  const [syllabus, setSyllabus] = useState<LibrarySyllabus | null>(null);
  const [resources, setResources] = useState<LibraryResource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCourse = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [coursesResponse, syllabusResponse, resourcesResponse] =
        await Promise.all([
          cachedRequest("library:courses", getLibraryCourses),
          cachedRequest(`library:course:${courseId}:syllabus`, () => getLibraryCourseSyllabus(courseId)),
          cachedRequest(`library:course:${courseId}:resources`, () => getLibraryCourseResources(courseId)),
        ]);

      setCourse(
        coursesResponse.data.courses.find((nextCourse) => nextCourse.id === courseId) ??
          null,
      );
      setSyllabus(syllabusResponse.data.syllabus);
      setResources(resourcesResponse.data.resources);
    } catch (caughtError) {
      setCourse(null);
      setSyllabus(null);
      setResources([]);
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    void loadCourse();
  }, [loadCourse]);

  const modules = syllabus?.modules ?? [];
  const syllabusResourceCount = useMemo(
    () =>
      modules.reduce(
        (total, module) => total + (module.resources?.length ?? 0),
        0,
      ),
    [modules],
  );

  return {
    course: course ?? syllabus,
    error,
    isLoading,
    modules,
    resources,
    syllabus,
    syllabusResourceCount,
    retry: loadCourse,
  };
}
