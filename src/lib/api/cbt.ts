import { apiClient } from "./client";
import type {
  CbtAttempt,
  StartCbtAttemptResponse,
  SubmitCbtAttemptInput,
  SubmitCbtAttemptResponse,
} from "@/src/types/cbt";

export interface CbtQuizSummary { id: string; title: string; description?: string | null; questionCount: number }
export function getCbtQuizzes() { return apiClient.get<{ data: { quizzes: CbtQuizSummary[] } }>("/cbt/quizzes"); }

export function startCbtAttempt(quizId: string) {
  return apiClient.post<{ data: StartCbtAttemptResponse }>(
    `/cbt/quizzes/${quizId}/start`,
  );
}

export function getCbtAttempt(attemptId: string) {
  return apiClient.get<{ data: { attempt: CbtAttempt } }>(
    `/cbt/attempts/${attemptId}`,
  );
}

export function submitCbtAttempt(
  attemptId: string,
  input: SubmitCbtAttemptInput,
) {
  return apiClient.post<{ data: SubmitCbtAttemptResponse }>(
    `/cbt/attempts/${attemptId}/submit`,
    input,
  );
}
