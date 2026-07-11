"use client";

import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import type { AnalyticsActivityLog } from "@/src/lib/api/analytics";
import { useAnalytics } from "../hooks/useAnalytics";

function formatMinutes(minutes?: number) {
  if (!minutes) {
    return "0 min";
  }

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

function formatAction(action: string) {
  return action
    .split("_")
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function getMetadataSummary(log: AnalyticsActivityLog) {
  if (!log.metadata) {
    return null;
  }

  const values = Object.entries(log.metadata)
    .filter(([, value]) => value !== null && value !== undefined)
    .slice(0, 2);

  if (values.length === 0) {
    return null;
  }

  return values.map(([key, value]) => `${key}: ${String(value)}`).join(" - ");
}

export function AnalyticsPage() {
  const { error, isLoading, logs, performance, retry, user } = useAnalytics();
  const xp = user?.xp ?? 0;
  const elo = user?.elo ?? 1000;
  const nextTierXp = 500;
  const xpProgress = Math.min(100, Math.round((xp % nextTierXp) / 5));

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Performance Analytics
        </span>
        <div className="mt-3 grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
          <div>
            <h1 className="font-h1 text-h1 text-primary">
              Study signals for {user?.name ?? "your account"}
            </h1>
            <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
              Review confirmed performance metrics from the activity ledger.
              Topic mastery, AI roadmaps, and rich charting are still being
              migrated.
            </p>
          </div>
          <Card className="border-secondary/30 bg-primary-container text-white shadow-[0_0_35px_rgba(0,227,253,0.12)]">
            <span className="font-label-sm text-label-sm text-secondary-container">
              Profile signals
            </span>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <p className="font-h2 text-h2 text-white">{xp}</p>
                <p className="text-sm text-on-primary-container">XP</p>
              </div>
              <div>
                <p className="font-h2 text-h2 text-white">{elo}</p>
                <p className="text-sm text-on-primary-container">Arena ELO</p>
              </div>
            </div>
          </Card>
        </div>
      </header>

      {isLoading ? (
        <Card>
          <LoadingState message="Loading analytics..." />
        </Card>
      ) : error ? (
        <ErrorState message={error} onRetry={retry} title="Analytics unavailable" />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-outline-variant/70 bg-surface-primary/95">
              <span className="font-label-sm text-label-sm text-secondary">
                Activity streak
              </span>
              <p className="mt-3 font-h2 text-h2 text-primary">
                {performance?.streak ?? 0} days
              </p>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Based on logged study activity.
              </p>
            </Card>
            <Card className="border-outline-variant/70 bg-surface-primary/95">
              <span className="font-label-sm text-label-sm text-secondary">
                Study time
              </span>
              <p className="mt-3 font-h2 text-h2 text-primary">
                {formatMinutes(performance?.totalStudyTimeMinutes)}
              </p>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Aggregated from supported telemetry events.
              </p>
            </Card>
            <Card className="border-outline-variant/70 bg-surface-primary/95">
              <span className="font-label-sm text-label-sm text-secondary">
                Average quiz score
              </span>
              <p className="mt-3 font-h2 text-h2 text-primary">
                {performance?.averageQuizScore ?? 0}%
              </p>
              <p className="mt-2 text-body-md text-on-surface-variant">
                CBT completion scores reported by the backend.
              </p>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
            <Card>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-h3 text-h3 text-primary">
                    Activity ledger
                  </h2>
                  <p className="mt-1 text-body-md text-on-surface-variant">
                    Latest telemetry events for your account.
                  </p>
                </div>
                <Link href="/cbt">
                  <Button variant="ghost">Practice CBT</Button>
                </Link>
              </div>

              {logs.length === 0 ? (
                <EmptyState
                  className="mt-5"
                  message="Complete CBT attempts, view resources, or use supported study flows to populate this ledger."
                  title="No activity yet"
                />
              ) : (
                <div className="mt-5 grid gap-3">
                  {logs.map((log) => {
                    const metadataSummary = getMetadataSummary(log);

                    return (
                      <div
                        className="rounded-lg border border-outline-variant/60 bg-surface-container-low/90 p-4"
                        key={log.id}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h3 className="font-semibold text-primary">
                              {formatAction(log.action)}
                            </h3>
                            <p className="mt-1 text-sm text-on-surface-variant">
                              {log.activityType} - {formatDate(log.createdAt)}
                            </p>
                          </div>
                          {typeof log.score === "number" ? (
                            <span className="rounded-full border border-secondary/20 bg-surface-container px-3 py-1 text-xs font-bold text-secondary">
                              {log.score}%
                            </span>
                          ) : null}
                        </div>
                        {metadataSummary ? (
                          <p className="mt-3 text-sm text-on-surface-variant">
                            {metadataSummary}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>

            <div className="grid gap-4">
              <Card>
                <h2 className="font-h3 text-h3 text-primary">XP progress</h2>
                <p className="mt-2 text-body-md text-on-surface-variant">
                  XP is currently read from the stored auth profile.
                </p>
                <div className="mt-5 h-3 overflow-hidden rounded-full bg-surface-container-highest">
                  <div
                    className="h-full rounded-full bg-secondary"
                    style={{ width: `${xpProgress}%` }}
                  />
                </div>
              </Card>

              <Card className="border-dashed">
                <h2 className="font-h3 text-h3 text-primary">Coming soon</h2>
                <p className="mt-2 text-body-md text-on-surface-variant">
                  Granular topic mastery, activity charts, and AI learning
                  roadmap suggestions need dedicated backend data before they
                  can be migrated honestly.
                </p>
              </Card>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
