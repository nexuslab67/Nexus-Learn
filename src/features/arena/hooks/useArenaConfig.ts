"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getArenaSubjects, getArenaTopics } from "@/src/lib/api/arena";
import type { ArenaDifficulty, ArenaMatchType, ArenaMode, ArenaTier } from "@/src/types/arena";
import { DEFAULT_ARENA_CONFIG } from "../constants";
import type { ArenaConfig, ArenaConfigPayload, ArenaSubject, ArenaTopic } from "../types";

const ARENA_CONFIG_KEY = "nexus_arena_config";

function isBrowser() {
  return typeof window !== "undefined";
}

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Unable to load Arena configuration.";
}

function readStoredConfig(): ArenaConfig {
  if (!isBrowser()) {
    return DEFAULT_ARENA_CONFIG;
  }

  const rawConfig = window.sessionStorage.getItem(ARENA_CONFIG_KEY);
  if (!rawConfig) {
    return DEFAULT_ARENA_CONFIG;
  }

  try {
    return { ...DEFAULT_ARENA_CONFIG, ...JSON.parse(rawConfig) } as ArenaConfig;
  } catch {
    window.sessionStorage.removeItem(ARENA_CONFIG_KEY);
    return DEFAULT_ARENA_CONFIG;
  }
}

export function useArenaConfig() {
  const [config, setConfigState] = useState<ArenaConfig>(DEFAULT_ARENA_CONFIG);
  const [subjects, setSubjects] = useState<ArenaSubject[]>([]);
  const [topics, setTopics] = useState<ArenaTopic[]>([]);
  const [isConfigHydrated, setIsConfigHydrated] = useState(false);
  const [isLoadingOptions, setIsLoadingOptions] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setConfigState(readStoredConfig());
    setIsConfigHydrated(true);
  }, []);

  const setConfig = useCallback((patch: Partial<ArenaConfig>) => {
    setConfigState((currentConfig) => {
      const nextConfig = { ...currentConfig, ...patch };

      if (isBrowser()) {
        window.sessionStorage.setItem(ARENA_CONFIG_KEY, JSON.stringify(nextConfig));
      }

      return nextConfig;
    });
  }, []);

  const chooseMatchType = useCallback(
    (matchType: ArenaMatchType) => setConfig({ matchType }),
    [setConfig],
  );

  const chooseMode = useCallback(
    (mode: ArenaMode) => setConfig({ mode }),
    [setConfig],
  );

  const chooseSubject = useCallback(
    (subjectId: string) => {
      const subject = subjects.find((item) => item.id === subjectId);
      setConfig({
        subjectId,
        subjectName: subject?.name ?? "",
        topicIds: [],
      });
    },
    [setConfig, subjects],
  );

  const loadOptions = useCallback(async () => {
    setIsLoadingOptions(true);
    setError(null);

    try {
      const [subjectsResponse, topicsResponse] = await Promise.all([
        getArenaSubjects(),
        getArenaTopics(),
      ]);
      setSubjects(subjectsResponse.data.subjects);
      setTopics(topicsResponse.data.topics);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoadingOptions(false);
    }
  }, []);

  useEffect(() => {
    void loadOptions();
  }, [loadOptions]);

  const availableTopics = useMemo(() => {
    if (!config.subjectId) {
      return topics;
    }

    return topics.filter((topic) => {
      if (topic.subjectId) {
        return topic.subjectId === config.subjectId;
      }

      return topic.subjects?.some((subject) => subject.id === config.subjectId);
    });
  }, [config.subjectId, topics]);

  const queuePayload = useMemo<ArenaConfigPayload | null>(() => {
    if (!config.matchType || !config.mode || !config.subjectId) {
      return null;
    }

    return {
      matchType: config.matchType,
      mode: config.mode,
      arenaTier: config.arenaTier,
      subjectId: config.subjectId,
      subjectName: config.subjectName,
      difficulty: config.difficulty,
      totalQuestions: config.totalQuestions,
      secondsPerQuestion: config.secondsPerQuestion,
      topicIds: config.topicIds,
      presetConfig: {
        matchType: config.matchType,
        arenaTier: config.arenaTier,
        subjectId: config.subjectId,
        subjectName: config.subjectName,
        difficulty: config.difficulty,
        totalQuestions: config.totalQuestions,
        secondsPerQuestion: config.secondsPerQuestion,
        topicIds: config.topicIds,
      },
    };
  }, [config]);

  return {
    availableTopics,
    config,
    error,
    isConfigHydrated,
    isLoadingOptions,
    queuePayload,
    subjects,
    chooseMatchType,
    chooseMode,
    chooseSubject,
    loadOptions,
    setConfig,
  };
}

export type ArenaConfigPatch = Partial<{
  matchType: ArenaMatchType;
  mode: ArenaMode;
  arenaTier: ArenaTier;
  difficulty: ArenaDifficulty;
}>;
