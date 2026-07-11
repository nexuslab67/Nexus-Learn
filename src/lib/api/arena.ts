import { apiClient } from "./client";
import type { ArenaSubject } from "@/src/types/arena";

export interface ArenaTopic {
  id: string;
  name: string;
  subjectId?: string;
  subjects?: ArenaSubject[];
}

export function getArenaSubjects() {
  return apiClient.get<{ data: { subjects: ArenaSubject[] } }>(
    "/subjects/active",
  );
}

export function getArenaTopics() {
  return apiClient.get<{ data: { topics: ArenaTopic[] } }>("/topics");
}
