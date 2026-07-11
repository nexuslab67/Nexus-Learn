import { apiClient } from "./client";

export interface AnalyticsPerformance {
  streak: number;
  totalStudyTimeMinutes: number;
  averageQuizScore: number;
}

export interface AnalyticsActivityLog {
  id: string;
  activityType: string;
  action: string;
  subjectId?: string | null;
  metadata?: Record<string, unknown> | null;
  score?: number | null;
  durationSeconds?: number | null;
  createdAt: string;
}

export function getAnalyticsPerformance() {
  return apiClient.get<{ data: AnalyticsPerformance }>(
    "/analytics/performance",
  );
}

export function getAnalyticsLedger(limit = 10) {
  return apiClient.get<{ data: { logs: AnalyticsActivityLog[] } }>(
    "/analytics/ledger",
    { query: { limit } },
  );
}
