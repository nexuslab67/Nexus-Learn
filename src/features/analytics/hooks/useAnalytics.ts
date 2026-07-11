"use client";

import { useCallback, useEffect, useState } from "react";
import { getStoredUserProfile } from "@/src/lib/api/auth";
import {
  getAnalyticsLedger,
  getAnalyticsPerformance,
  type AnalyticsActivityLog,
  type AnalyticsPerformance,
} from "@/src/lib/api/analytics";
import type { AuthUser } from "@/src/types/auth";
import { cachedRequest } from "@/src/lib/client-cache";

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Analytics data could not be loaded.";
}

export function useAnalytics() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [performance, setPerformance] = useState<AnalyticsPerformance | null>(
    null,
  );
  const [logs, setLogs] = useState<AnalyticsActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [performanceResponse, ledgerResponse] = await Promise.all([
        cachedRequest("analytics:performance", getAnalyticsPerformance, 60_000),
        cachedRequest("analytics:ledger", getAnalyticsLedger, 60_000),
      ]);

      setPerformance(performanceResponse.data);
      setLogs(ledgerResponse.data.logs);
    } catch (caughtError) {
      setPerformance(null);
      setLogs([]);
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    setUser(getStoredUserProfile());
    void loadAnalytics();
  }, [loadAnalytics]);

  return {
    error,
    isLoading,
    logs,
    performance,
    user,
    retry: loadAnalytics,
  };
}
