import { apiClient } from "./client";

export interface Subject {
  id: string;
  name: string;
  description?: string | null;
  topics?: Array<{ id: string; name: string }>;
}

export function getActiveSubjects() {
  return apiClient.get<{ data: { subjects: Subject[] } }>("/subjects/active");
}

export function createSubject(input: {
  name: string;
  description?: string;
  topics?: string[];
}) {
  return apiClient.post<{ data: { subject: Subject } }>("/subjects", input);
}
