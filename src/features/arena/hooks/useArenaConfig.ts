"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getArenaAvailability, getArenaTopics, type ArenaAvailableSubject } from "@/src/lib/api/arena";
import { cachedRequest } from "@/src/lib/client-cache";
import type { ArenaDifficulty, ArenaMatchType, ArenaMode, ArenaTier } from "@/src/types/arena";
import { BATTLE_ROYALE_QUESTION_POOL_SIZE, DEFAULT_ARENA_CONFIG } from "../constants";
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
  const [subjects, setSubjects] = useState<ArenaAvailableSubject[]>([]);
  const [topics, setTopics] = useState<ArenaTopic[]>([]);
  const [isConfigHydrated, setIsConfigHydrated] = useState(false);
  const [isLoadingOptions, setIsLoadingOptions] = useState(false);
  const [areOptionsReady, setAreOptionsReady] = useState(false);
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
        cachedRequest("arena:availability", getArenaAvailability, 180_000),
        getArenaTopics(),
      ]);
      setSubjects(subjectsResponse.data.subjects);
      setTopics(topicsResponse.data.topics);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoadingOptions(false);
      setAreOptionsReady(true);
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

  const availableTiers = useMemo(() => {
    const selected = subjects.find((subject) => subject.id === config.subjectId);
    return selected?.levels ?? [...new Set(subjects.flatMap((subject) => subject.levels))];
  }, [config.subjectId, subjects]);

  const filteredSubjects = useMemo(
    () => subjects.filter((subject) => subject.levels.includes(config.arenaTier)),
    [config.arenaTier, subjects],
  );

  const availableDifficulties = useMemo(() => {
    if (config.subjectId) {
      return subjects.find((subject) => subject.id === config.subjectId)?.difficultiesByLevel[config.arenaTier] ?? [];
    }
    return [...new Set(filteredSubjects.flatMap((subject) => subject.difficultiesByLevel[config.arenaTier] ?? []))];
  }, [config.arenaTier, config.subjectId, filteredSubjects, subjects]);

  useEffect(() => {
    if (!isConfigHydrated || subjects.length === 0) return;
    const selected = subjects.find((subject) => subject.id === config.subjectId);
    if (selected && !selected.levels.includes(config.arenaTier)) {
      setConfig({ subjectId: "", subjectName: "", topicIds: [] });
      return;
    }
    if (config.subjectId && availableDifficulties.length > 0 && !availableDifficulties.includes(config.difficulty)) {
      setConfig({ difficulty: availableDifficulties[0] });
    }
  }, [availableDifficulties, config.arenaTier, config.difficulty, config.subjectId, isConfigHydrated, setConfig, subjects]);

  const queuePayload = useMemo<ArenaConfigPayload | null>(() => {
    if (!config.matchType || !config.mode || !config.subjectId || !availableTiers.includes(config.arenaTier) || !availableDifficulties.includes(config.difficulty)) {
      return null;
    }

    const effectiveTotalQuestions =
      config.mode === "BATTLE_ROYALE"
        ? BATTLE_ROYALE_QUESTION_POOL_SIZE
        : config.totalQuestions;

    return {
      matchType: config.matchType,
      mode: config.mode,
      arenaTier: config.arenaTier,
      subjectId: config.subjectId,
      subjectName: config.subjectName,
      difficulty: config.difficulty,
      totalQuestions: effectiveTotalQuestions,
      secondsPerQuestion: config.secondsPerQuestion,
      topicIds: config.topicIds,
      presetConfig: {
        matchType: config.matchType,
        arenaTier: config.arenaTier,
        subjectId: config.subjectId,
        subjectName: config.subjectName,
        difficulty: config.difficulty,
        totalQuestions: effectiveTotalQuestions,
        secondsPerQuestion: config.secondsPerQuestion,
        topicIds: config.topicIds,
      },
    };
  }, [availableDifficulties, availableTiers, config]);

  return {
    availableTopics,
    config,
    error,
    isConfigHydrated,
    areOptionsReady,
    isLoadingOptions,
    queuePayload,
    subjects,
    filteredSubjects,
    availableTiers,
    availableDifficulties,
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
