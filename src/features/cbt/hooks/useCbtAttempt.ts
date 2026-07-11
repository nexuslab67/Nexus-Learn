"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getCbtAttempt,
  startCbtAttempt,
  submitCbtAttempt,
} from "@/src/lib/api/cbt";
import type {
  CbtAnswerInput,
  CbtAttempt,
  CbtQuestion,
  StartCbtAttemptResponse,
  SubmitCbtAttemptResponse,
} from "@/src/types/cbt";

const ACTIVE_ATTEMPT_KEY = "nexus_cbt_active_attempt";
const RESULT_KEY = "nexus_cbt_last_result";

interface StoredStartedAttempt extends StartCbtAttemptResponse {
  storedAt: string;
}

function isBrowser() {
  return typeof window !== "undefined";
}

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Unable to load CBT attempt. Please try again.";
}

function getActiveAttemptKey(attemptId: string) {
  return `${ACTIVE_ATTEMPT_KEY}:${attemptId}`;
}

function getResultKey(attemptId: string) {
  return `${RESULT_KEY}:${attemptId}`;
}

export function storeStartedAttempt(data: StartCbtAttemptResponse) {
  if (!isBrowser()) {
    return;
  }

  window.sessionStorage.setItem(
    getActiveAttemptKey(data.attempt.id),
    JSON.stringify({ ...data, storedAt: new Date().toISOString() }),
  );
}

export function getStoredStartedAttempt(attemptId: string) {
  if (!isBrowser()) {
    return null;
  }

  const rawAttempt = window.sessionStorage.getItem(getActiveAttemptKey(attemptId));
  if (!rawAttempt) {
    return null;
  }

  try {
    return JSON.parse(rawAttempt) as StoredStartedAttempt;
  } catch {
    window.sessionStorage.removeItem(getActiveAttemptKey(attemptId));
    return null;
  }
}

export function storeCbtResult(
  attemptId: string,
  result: SubmitCbtAttemptResponse,
) {
  if (!isBrowser()) {
    return;
  }

  window.sessionStorage.setItem(getResultKey(attemptId), JSON.stringify(result));
}

export function getStoredCbtResult(attemptId: string) {
  if (!isBrowser()) {
    return null;
  }

  const rawResult = window.sessionStorage.getItem(getResultKey(attemptId));
  if (!rawResult) {
    return null;
  }

  try {
    return JSON.parse(rawResult) as SubmitCbtAttemptResponse;
  } catch {
    window.sessionStorage.removeItem(getResultKey(attemptId));
    return null;
  }
}

export function useCbtAttempt(attemptId?: string) {
  const [attempt, setAttempt] = useState<CbtAttempt | null>(null);
  const [title, setTitle] = useState("CBT Practice");
  const [questions, setQuestions] = useState<CbtQuestion[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>(
    {},
  );
  const [result, setResult] = useState<SubmitCbtAttemptResponse | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(attemptId));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startAttempt = useCallback(async (quizId: string) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await startCbtAttempt(quizId);
      storeStartedAttempt(response.data);
      return response.data;
    } catch (caughtError) {
      const message = getErrorMessage(caughtError);
      setError(message);
      throw new Error(message);
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const loadActiveAttempt = useCallback((nextAttemptId: string) => {
    setIsLoading(true);
    setError(null);

    const storedAttempt = getStoredStartedAttempt(nextAttemptId);
    if (!storedAttempt) {
      setError(
        "This practice attempt is not available in this browser session. Please start a new CBT attempt.",
      );
      setIsLoading(false);
      return;
    }

    setAttempt(storedAttempt.attempt);
    setTitle(storedAttempt.title);
    setQuestions(storedAttempt.questions);
    setIsLoading(false);
  }, []);

  const loadResult = useCallback(async (nextAttemptId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const [attemptResponse, storedResult] = await Promise.all([
        getCbtAttempt(nextAttemptId),
        Promise.resolve(getStoredCbtResult(nextAttemptId)),
      ]);

      setAttempt(attemptResponse.data.attempt);
      setTitle(attemptResponse.data.attempt.quiz?.title ?? "CBT Practice");
      setResult(storedResult);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const selectAnswer = useCallback((questionId: string, selectedAnswer: string) => {
    setSelectedAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: selectedAnswer,
    }));
  }, []);

  const submitAttempt = useCallback(async () => {
    if (!attemptId) {
      throw new Error("Attempt ID is required.");
    }

    const answers: CbtAnswerInput[] = Object.entries(selectedAnswers).map(
      ([questionId, selectedAnswer]) => ({ questionId, selectedAnswer }),
    );

    if (answers.length === 0) {
      const message = "Select at least one answer before submitting.";
      setError(message);
      throw new Error(message);
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await submitCbtAttempt(attemptId, { answers });
      storeCbtResult(attemptId, response.data);
      setResult(response.data);
      return response.data;
    } catch (caughtError) {
      const message = getErrorMessage(caughtError);
      setError(message);
      throw new Error(message);
    } finally {
      setIsSubmitting(false);
    }
  }, [attemptId, selectedAnswers]);

  useEffect(() => {
    if (attemptId) {
      loadActiveAttempt(attemptId);
    }
  }, [attemptId, loadActiveAttempt]);

  return {
    attempt,
    error,
    isLoading,
    isSubmitting,
    questions,
    result,
    selectedAnswers,
    title,
    loadResult,
    selectAnswer,
    startAttempt,
    submitAttempt,
  };
}
