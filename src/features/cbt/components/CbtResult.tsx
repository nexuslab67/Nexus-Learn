"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { Input } from "@/src/components/ui/Input";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { saveQuestionsAsFlashcards } from "@/src/lib/api/flashcards";
import { useCbtAttempt } from "../hooks/useCbtAttempt";
import { WrongQuestions } from "./WrongQuestions";

export function CbtResult({ attemptId }: { attemptId: string }) {
  const { attempt, error, isLoading, loadResult, result, title } = useCbtAttempt();
  const [deckId, setDeckId] = useState("");
  const [saveState, setSaveState] = useState<{
    isSaving: boolean;
    message: string | null;
    error: string | null;
    savedDeckId: string | null;
    savedResultKey: string | null;
  }>({
    isSaving: false,
    message: null,
    error: null,
    savedDeckId: null,
    savedResultKey: null,
  });

  useEffect(() => {
    void loadResult(attemptId);
  }, [attemptId, loadResult]);

  const wrongAnswers = useMemo(
    () => attempt?.answers?.filter((answer) => !answer.isCorrect) ?? [],
    [attempt?.answers],
  );

  const wrongQuestionIds = useMemo(() => {
    const idsFromResult = result?.wrongQuestionIds ?? [];
    const idsFromAttempt = wrongAnswers.map((answer) => answer.questionId);
    return Array.from(new Set([...idsFromResult, ...idsFromAttempt]));
  }, [result?.wrongQuestionIds, wrongAnswers]);

  const resultSaveKey = useMemo(
    () => wrongQuestionIds.slice().sort().join("|"),
    [wrongQuestionIds],
  );

  const score = result?.score ?? attempt?.score ?? 0;
  const total = result?.total ?? attempt?.total ?? attempt?.answers?.length ?? 0;
  const correct = total > 0 ? score : 0;
  const wrong = Math.max(total - correct, 0);
  const trimmedDeckId = deckId.trim();
  const isSavedToSelectedDeck =
    Boolean(trimmedDeckId) &&
    saveState.savedDeckId === trimmedDeckId &&
    saveState.savedResultKey === resultSaveKey;

  async function handleSaveWrongQuestions(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSavedToSelectedDeck) {
      return;
    }

    setSaveState((currentState) => ({
      ...currentState,
      isSaving: true,
      message: null,
      error: null,
    }));

    try {
      await saveQuestionsAsFlashcards({
        deckId: trimmedDeckId,
        questionIds: wrongQuestionIds,
        sourceType: "CBT",
      });
      setSaveState({
        isSaving: false,
        message: `Wrong questions were saved to deck ${trimmedDeckId}.`,
        error: null,
        savedDeckId: trimmedDeckId,
        savedResultKey: resultSaveKey,
      });
    } catch (caughtError) {
      setSaveState((currentState) => ({
        ...currentState,
        isSaving: false,
        message: null,
        error:
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to save wrong questions.",
      }));
    }
  }

  if (isLoading) {
    return <LoadingState message="Loading result..." />;
  }

  if (error) {
    return <ErrorState message={error} title="Result unavailable" />;
  }

  if (!attempt) {
    return (
      <EmptyState
        message="This attempt result could not be found."
        title="No result available"
      />
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          CBT Result
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-primary">{title}</h1>
        <p className="mt-3 text-body-lg text-on-surface-variant">
          Score: {score} out of {total}
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Score", `${score}/${total}`],
          ["Correct", String(correct)],
          ["Wrong", String(wrong)],
        ].map(([label, value]) => (
          <div
            className="rounded-lg border border-outline-variant/70 bg-surface-container-lowest/80 p-5"
            key={label}
          >
            <p className="text-sm font-bold uppercase text-on-surface-variant">
              {label}
            </p>
            <p className="mt-2 font-h2 text-h2 text-primary">{value}</p>
          </div>
        ))}
      </div>

      {wrongQuestionIds.length > 0 ? (
        <form
          className="rounded-lg border border-outline-variant/70 bg-surface-container-lowest/80 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.2)]"
          onSubmit={handleSaveWrongQuestions}
        >
          <h2 className="font-h3 text-h3 text-primary">
            Save wrong questions to Flashcards
          </h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Backend support exists for saving CBT question IDs into a deck. Enter
            a deck ID to save these missed questions.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <Input
              label="Flashcard deck ID"
              name="deckId"
              onChange={(event) => {
                setDeckId(event.target.value);
                setSaveState((currentState) => ({
                  ...currentState,
                  isSaving: false,
                  message: null,
                  error: null,
                }));
              }}
              placeholder="Paste deck ID"
              required
              value={deckId}
            />
            <Button
              disabled={
                !trimmedDeckId ||
                wrongQuestionIds.length === 0 ||
                isSavedToSelectedDeck
              }
              isLoading={saveState.isSaving}
              type="submit"
            >
              {isSavedToSelectedDeck ? "Saved" : "Save missed questions"}
            </Button>
          </div>
          {saveState.message ? (
            <p className="mt-3 text-sm font-semibold text-secondary">
              {saveState.message}
            </p>
          ) : null}
          {saveState.error ? (
            <p className="mt-3 text-sm font-semibold text-error">
              {saveState.error}
            </p>
          ) : null}
        </form>
      ) : null}

      <WrongQuestions wrongAnswers={wrongAnswers} />
    </section>
  );
}
