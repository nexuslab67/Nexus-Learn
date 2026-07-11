"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getStoredUserProfile } from "@/src/lib/api/auth";
import {
  enrollInLibraryCourse,
  getLibraryCourses,
  type LibraryCourse,
} from "@/src/lib/api/library";
import type { AuthUser } from "@/src/types/auth";
import { cachedRequest, invalidateClientCache } from "@/src/lib/client-cache";

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Library data could not be loaded.";
}

export function useLibrary() {
  const [courses, setCourses] = useState<LibraryCourse[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [enrollingCourseId, setEnrollingCourseId] = useState<string | null>(null);
  const [enrollmentMessages, setEnrollmentMessages] = useState<
    Record<string, string>
  >({});

  const loadCourses = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await cachedRequest("library:courses", getLibraryCourses);
      setCourses(response.data.courses);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
      setCourses([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    setUser(getStoredUserProfile());
    void loadCourses();
  }, [loadCourses]);

  const enroll = useCallback(async (course: LibraryCourse) => {
    setEnrollingCourseId(course.id);
    setEnrollmentMessages((currentMessages) => ({
      ...currentMessages,
      [course.id]: "",
    }));

    try {
      const response = await enrollInLibraryCourse(course.id);
      invalidateClientCache("library:");
      invalidateClientCache("explore:");
      setEnrollmentMessages((currentMessages) => ({
        ...currentMessages,
        [course.id]:
          response.message ?? `${course.code} was added to your library.`,
      }));
    } catch (caughtError) {
      setEnrollmentMessages((currentMessages) => ({
        ...currentMessages,
        [course.id]: getErrorMessage(caughtError),
      }));
    } finally {
      setEnrollingCourseId(null);
    }
  }, []);

  const topicCount = useMemo(
    () => courses.reduce((total, course) => total + (course.topics?.length ?? 0), 0),
    [courses],
  );

  return {
    courses,
    enrollmentMessages,
    error,
    isLoading,
    enrollingCourseId,
    topicCount,
    user,
    enroll,
    retry: loadCourses,
  };
}
