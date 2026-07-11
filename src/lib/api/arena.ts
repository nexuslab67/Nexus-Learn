import { apiClient } from "./client";
import type { ArenaSubject } from "@/src/types/arena";
import type { ArenaDifficulty, ArenaTier } from "@/src/types/arena";

export interface ArenaAvailableSubject extends ArenaSubject {
  levels: ArenaTier[];
  difficultiesByLevel: Partial<Record<ArenaTier, ArenaDifficulty[]>>;
}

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

export function getArenaAvailability() {
  return apiClient.get<{ data: { subjects: ArenaAvailableSubject[] } }>(
    "/subjects/arena-availability",
  );
}
