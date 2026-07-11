import { apiClient } from "./client";

export interface Topic {
  id: string;
  name: string;
  description?: string | null;
  subjects?: Array<{ id: string; name: string }>;
}

export function getTopics() {
  return apiClient.get<{ data: { topics: Topic[] } }>("/topics");
}

export function createTopic(input: {
  name: string;
  description?: string;
  subjectIds?: string[];
}) {
  return apiClient.post<{ data: { topic: Topic } }>("/topics", input);
}
