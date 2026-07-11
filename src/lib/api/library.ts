import { apiClient } from "./client";

export interface LibrarySubject {
  id: string;
  name: string;
  description?: string | null;
}

export interface LibraryTopic {
  id: string;
  name: string;
  description?: string | null;
  subjects?: LibrarySubject[];
}

export interface LibraryCourse {
  id: string;
  title: string;
  description?: string | null;
  code: string;
  isFree?: boolean;
  isPublished?: boolean;
  price?: string | number;
  topics?: LibraryTopic[];
}

export interface LibraryResource {
  id: string;
  title: string;
  type: string;
  isFreePreview?: boolean;
  isLocked?: boolean;
  fileUrl?: string | null;
}

export interface LibraryModule {
  id: string;
  title: string;
  order: number;
  resources?: LibraryResource[];
}

export interface LibrarySyllabus extends LibraryCourse {
  modules?: LibraryModule[];
}

export interface LibraryEnrollment {
  id: string;
  courseId: string;
  userId?: string;
  paymentStatus?: string;
  enrolledAt?: string;
  course?: Pick<LibraryCourse, "title" | "code">;
}

export function getLibraryCourses(search?: string) {
  return apiClient.get<{ data: { courses: LibraryCourse[] } }>("/courses", {
    query: search ? { search } : undefined,
  });
}

export function getLibraryCourseSyllabus(courseId: string) {
  return apiClient.get<{ data: { syllabus: LibrarySyllabus } }>(
    `/courses/${courseId}/syllabus`,
  );
}

export function getLibraryCourseResources(courseId: string) {
  return apiClient.get<{ data: { resources: LibraryResource[] } }>(
    `/courses/${courseId}/resources`,
  );
}

export function enrollInLibraryCourse(courseId: string) {
  return apiClient.post<{
    message?: string;
    data: { enrollment: LibraryEnrollment };
  }>("/enrollment", { courseId });
}
