"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { Select } from "@/src/components/ui/Select";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import { saveQuestionsAsFlashcards } from "@/src/lib/api/flashcards";
import { useFlashcards } from "@/src/features/flashcards/hooks/useFlashcards";
import type { FlashcardDeck } from "@/src/types/flashcards";
import type { ArenaMatch } from "@/src/types/arena";
import {
  getStoredArenaMatchReady,
  getStoredArenaMatchResult,
} from "../match-storage";
import {
  getPlayerBadgeLabel,
  getPlayerDisplayName,
} from "../modes/shared/gameplay-utils";
import type { ArenaLeaderboardEntry, ArenaMatchResultPayload } from "../types";

type ResultTone = "success" | "danger" | "neutral";

interface MissedQuestionDisplay {
  id: string;
  text: string;
  selectedAnswer?: string;
  correctAnswer?: string;
}

function getResultWinnerId(result: ArenaMatchResultPayload | null) {
  return typeof result?.winnerId === "string" ? result.winnerId : null;
}

function getResultTone(
  result: ArenaMatchResultPayload | null,
  currentUserId?: string,
): ResultTone {
  const message = result?.message?.toLowerCase() ?? "";
  if (message.includes("draw") || message.includes("tie")) {
    return "neutral";
  }

  const winnerId = getResultWinnerId(result);
  if (winnerId && currentUserId) {
    return winnerId === currentUserId ? "success" : "danger";
  }

  const leaderboard = result?.leaderboard ?? [];
  const topScore = leaderboard[0]?.score;
  const topScores =
    topScore === undefined
      ? []
      : leaderboard.filter((entry) => entry.score === topScore);

  if (topScores.length > 1) {
    return "neutral";
  }

  if (currentUserId && leaderboard[0]?.userId) {
    return leaderboard[0].userId === currentUserId ? "success" : "danger";
  }

  return "neutral";
}

function getOutcomeClasses(tone: ResultTone) {
  if (tone === "success") {
    return "border-secondary/35 bg-tertiary-container/40 text-on-tertiary-container";
  }

  if (tone === "danger") {
    return "border-error/40 bg-error-container/50 text-on-error-container";
  }

  return "border-outline-variant/60 bg-surface-container-low text-on-surface-variant";
}

function getLeaderboardRowClasses(
  entry: ArenaLeaderboardEntry,
  index: number,
  tone: ResultTone,
) {
  if (entry.status === "ELIMINATED") {
    return "border-error/40 bg-error-container/45 text-on-error-container";
  }

  if (index === 0 && tone === "success") {
    return "border-secondary/35 bg-tertiary-container/35 text-on-tertiary-container";
  }

  if (index === 0 && tone === "danger") {
    return "border-error/35 bg-error-container/35 text-on-error-container";
  }

  return "border-outline-variant/60 bg-surface-container-low text-primary";
}

function getQuestionText(value: unknown) {
  if (!value || typeof value !== "object") {
    return null;
  }

  const question = value as {
    text?: unknown;
    title?: unknown;
    question?: unknown;
    prompt?: unknown;
  };
  const text =
    question.text ?? question.title ?? question.question ?? question.prompt;

  return typeof text === "string" && text.trim() ? text.trim() : null;
}

function getAnswerText(value: unknown, keys: string[]) {
  if (!value || typeof value !== "object") {
    return null;
  }

  const record = value as Record<string, unknown>;

  for (const key of keys) {
    const answer = record[key];
    if (typeof answer === "string" && answer.trim()) {
      return answer.trim();
    }
  }

  return null;
}

function getQuestionId(value: unknown) {
  if (!value || typeof value !== "object") {
    return null;
  }

  const question = value as { id?: unknown; questionId?: unknown };
  const id = question.id ?? question.questionId;

  return typeof id === "string" && id.trim() ? id.trim() : null;
}

function getMissedQuestionDetails(result: ArenaMatchResultPayload | null) {
  const detailCandidates = [
    result?.wrongQuestions,
    result?.missedQuestions,
    result?.questions,
  ].filter(Array.isArray) as unknown[][];

  const detailsById = new Map<string, Omit<MissedQuestionDisplay, "id">>();

  detailCandidates.flat().forEach((item) => {
    const id = getQuestionId(item);
    const text = getQuestionText(item);
    const selectedAnswer = getAnswerText(item, [
      "selectedAnswer",
      "selected",
      "answer",
      "submittedAnswer",
    ]);
    const correctAnswer = getAnswerText(item, [
      "correctAnswer",
      "correct",
      "answerKey",
    ]);

    if (id && text) {
      detailsById.set(id, {
        text,
        selectedAnswer: selectedAnswer ?? undefined,
        correctAnswer: correctAnswer ?? undefined,
      });
    }
  });

  return detailsById;
}

function normalizeDeckName(name?: string | null) {
  return name?.trim().replace(/\s+/g, " ").toLowerCase() ?? "";
}

function formatArenaLabel(value?: string | null) {
  if (!value) {
    return "";
  }

  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getDeckDisplayName(deck: FlashcardDeck | null) {
  return deck?.title ?? deck?.name ?? "the selected deck";
}

export function ArenaResults() {
  const [result, setResult] = useState<ArenaMatchResultPayload | null>(null);
  const [storedMatch, setStoredMatch] = useState<ArenaMatch | null>(null);
  const [storedPlayers, setStoredPlayers] = useState<ArenaLeaderboardEntry[]>([]);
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
  const {
    decks,
    error: decksError,
    isLoading: isLoadingDecks,
    isMutating: isMutatingDeck,
    addDeck,
    reload: reloadDecks,
  } = useFlashcards();
  const { user } = useAuth();

  useEffect(() => {
    const match = getStoredArenaMatchReady();

    setResult(getStoredArenaMatchResult());
    setStoredMatch(match);
    setStoredPlayers(
      match?.players.map((player) => ({
        userId: player.userId ?? player.id,
        socketId: player.socketId,
        name: player.name,
      })) ?? [],
    );
  }, []);

  const wrongQuestionIds = useMemo(() => {
    const resultIds = result?.wrongQuestionIds ?? [];
    const leaderboardIds =
      result?.leaderboard?.flatMap((entry) => entry.wrongQuestionIds ?? []) ?? [];

    return Array.from(new Set([...resultIds, ...leaderboardIds]));
  }, [result]);

  const missedQuestions = useMemo<MissedQuestionDisplay[]>(() => {
    const detailsById = getMissedQuestionDetails(result);

    return wrongQuestionIds.map((id) => ({
      id,
      text: detailsById.get(id)?.text ?? "Missed question",
      selectedAnswer: detailsById.get(id)?.selectedAnswer,
      correctAnswer: detailsById.get(id)?.correctAnswer,
    }));
  }, [result, wrongQuestionIds]);

  const resultSaveKey = useMemo(
    () => wrongQuestionIds.slice().sort().join("|"),
    [wrongQuestionIds],
  );

  const selectedDeck = useMemo(
    () => decks.find((deck) => deck.id === deckId) ?? null,
    [deckId, decks],
  );
  const arenaReviewDeckName = useMemo(() => {
    const subjectName = storedMatch?.subjectName?.trim() || "Arena";
    const level = formatArenaLabel(storedMatch?.arenaTier);

    return [subjectName, level, "missed arena questions"]
      .filter(Boolean)
      .join(" ");
  }, [storedMatch]);
  const matchingArenaDeck = useMemo(() => {
    const normalizedTargetName = normalizeDeckName(arenaReviewDeckName);

    return (
      decks.find(
        (deck) =>
          normalizeDeckName(deck.title) === normalizedTargetName ||
          normalizeDeckName(deck.name) === normalizedTargetName,
      ) ?? null
    );
  }, [arenaReviewDeckName, decks]);

  const isSavedToSelectedDeck =
    Boolean(deckId) &&
    saveState.savedDeckId === deckId &&
    saveState.savedResultKey === resultSaveKey;
  const isSavedToArenaDeck =
    Boolean(matchingArenaDeck) &&
    saveState.savedDeckId === matchingArenaDeck?.id &&
    saveState.savedResultKey === resultSaveKey;
  const resultTone = getResultTone(result, user?.id);
  const resultTitle =
    resultTone === "success"
      ? "Victory"
      : resultTone === "danger"
        ? "Defeat"
        : "Arena results";
  const outcomeLabel =
    resultTone === "success"
      ? "Win"
      : resultTone === "danger"
        ? "Review missed questions"
        : "Final standings";

  function getStoredName(entry: ArenaLeaderboardEntry) {
    return storedPlayers.find((player) => player.userId === entry.userId)?.name;
  }

  async function saveMissedQuestionsToDeck(targetDeck: FlashcardDeck | null) {
    if (!targetDeck?.id) {
      setSaveState({
        isSaving: false,
        message: null,
        error: "Choose a flashcard deck before saving.",
        savedDeckId: saveState.savedDeckId,
        savedResultKey: saveState.savedResultKey,
      });
      return;
    }

    if (
      saveState.savedDeckId === targetDeck.id &&
      saveState.savedResultKey === resultSaveKey
    ) {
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
        deckId: targetDeck.id,
        questionIds: wrongQuestionIds,
        sourceType: "ARENA",
      });
      setSaveState({
        isSaving: false,
        message: `Missed Arena questions were saved to ${getDeckDisplayName(
          targetDeck,
        )}.`,
        error: null,
        savedDeckId: targetDeck.id,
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
            : "Unable to save missed Arena questions.",
      }));
    }
  }

  async function handleSaveWrongQuestions(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await saveMissedQuestionsToDeck(selectedDeck);
  }

  async function handleSaveToArenaDeck() {
    if (isSavedToArenaDeck) {
      return;
    }

    setSaveState((currentState) => ({
      ...currentState,
      isSaving: true,
      message: null,
      error: null,
    }));

    let targetDeck = matchingArenaDeck;

    if (!targetDeck) {
      try {
        targetDeck = await addDeck({
          name: arenaReviewDeckName,
          description: "Missed questions saved from Arena results.",
          subjectId: storedMatch?.subjectId ?? null,
        });
      } catch (caughtError) {
        setSaveState((currentState) => ({
          ...currentState,
          isSaving: false,
          message: null,
          error:
            caughtError instanceof Error
              ? `Deck creation failed: ${caughtError.message}`
              : "Deck creation failed. No questions were saved.",
        }));
        return;
      }
    }

    setDeckId(targetDeck.id);
    await saveMissedQuestionsToDeck(targetDeck);
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className={`rounded-xl border p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)] ${getOutcomeClasses(resultTone)}`}>
        <span className="font-label-sm text-label-sm text-secondary">
          Arena results
        </span>
        <h1 className="arena-type-critical mt-3 font-h1 text-h1 text-primary">
          {resultTitle}
        </h1>
        <p className="mt-3 text-body-lg text-on-surface-variant">
          {result?.message ??
            "No Arena result is stored in this browser session yet."}
        </p>
        <div className="mt-4 inline-flex rounded-full border border-current/20 px-3 py-1 text-sm font-bold uppercase">
          {outcomeLabel}
        </div>
      </header>

      {result && storedMatch?.mode !== "BATTLE_ROYALE" ? (
        <Card className="border-secondary/25 bg-surface-container-lowest/85">
          <h2 className="font-h3 text-h3 text-primary">Match totals</h2>
          <div className="mt-3 grid gap-2 text-sm text-on-surface-variant sm:grid-cols-3">
            <span>Requested: {result.requestedQuestions ?? "—"}</span>
            <span>Playable: {result.playableQuestions ?? result.fetchedQuestions ?? "—"}</span>
            <span>Attempts: {result.questionsAttempted ?? "—"}</span>
          </div>
        </Card>
      ) : null}

      {result && storedMatch?.mode === "BATTLE_ROYALE" ? (
        <Card className="border-secondary/25 bg-surface-container-lowest/85">
          <h2 className="font-h3 text-h3 text-primary">Survival totals</h2>
          <p className="mt-3 text-sm text-on-surface-variant">
            Questions attempted: {result.questionsAttempted ?? "—"}
          </p>
        </Card>
      ) : null}

      {result?.leaderboard?.length ? (
        <Card className="border-secondary/25 bg-surface-container-lowest/85">
          <h2 className="font-h3 text-h3 text-primary">Leaderboard</h2>
          <div className="mt-4 grid gap-3">
            {result.leaderboard.map((entry, index) => (
              <div
                className={`flex items-center justify-between rounded-lg border px-4 py-3 ${getLeaderboardRowClasses(entry, index, resultTone)}`}
                key={entry.userId}
              >
                <span className="flex min-w-0 flex-col gap-1">
                  {getPlayerBadgeLabel(entry, {
                    currentUserId: user?.id,
                    hasCurrentPlayer: result.leaderboard?.some(
                      (player) => player.userId === user?.id,
                    ),
                    totalPlayers: result.leaderboard?.length ?? 0,
                  }) === "You" ? (
                    <span className="text-[10px] font-bold uppercase text-secondary">
                      You
                    </span>
                  ) : null}
                  <span className="truncate font-semibold text-primary">
                    #{index + 1}{" "}
                    {getPlayerDisplayName(
                      { ...entry, name: entry.name ?? getStoredName(entry) },
                      index,
                    )}
                  </span>
                </span>
                <span className="font-bold text-secondary">
                  {entry.score ?? 0} pts
                </span>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <Card className="border-dashed border-secondary/30 bg-surface-container-lowest/80">
          <h2 className="font-h3 text-h3 text-primary">Leaderboard</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            No live standings are stored yet.
          </p>
        </Card>
      )}

      <Card className="border-secondary/25 bg-surface-container-lowest/85">
        <h2 className="font-h3 text-h3 text-primary">Missed questions</h2>
        {missedQuestions.length > 0 ? (
          <div className="mt-3 grid gap-3">
            {missedQuestions.map((question) => (
              <div
                className="rounded-lg border border-outline-variant/60 bg-surface-container-low px-3 py-2"
                key={question.id}
              >
                <p className="text-sm font-semibold text-primary">
                  {question.text}
                </p>
                {question.selectedAnswer || question.correctAnswer ? (
                  <div className="mt-2 grid gap-1 text-xs text-on-surface-variant">
                    {question.selectedAnswer ? (
                      <span>Selected: {question.selectedAnswer}</span>
                    ) : null}
                    {question.correctAnswer ? (
                      <span>Correct: {question.correctAnswer}</span>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-body-md text-on-surface-variant">
            No missed Arena questions were reported.
          </p>
        )}
      </Card>

      <Card className="border-secondary/25 bg-surface-container-lowest/85">
        <h2 className="font-h3 text-h3 text-primary">
          Save missed questions to Flashcards
        </h2>
        {wrongQuestionIds.length === 0 ? (
          <p className="mt-2 text-body-md text-on-surface-variant">
            There are no missed Arena questions to save from this result.
          </p>
        ) : null}

        {wrongQuestionIds.length > 0 && isLoadingDecks ? (
          <div className="mt-4">
            <LoadingState message="Loading your flashcard decks..." />
          </div>
        ) : null}

        {wrongQuestionIds.length > 0 && !isLoadingDecks && decksError ? (
          <div className="mt-4">
            <ErrorState
              message={decksError}
              onRetry={reloadDecks}
              title="Decks unavailable"
            />
          </div>
        ) : null}

        {wrongQuestionIds.length > 0 &&
        !isLoadingDecks &&
        !decksError &&
        decks.length === 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button
              disabled={isSavedToArenaDeck}
              isLoading={saveState.isSaving || isMutatingDeck}
              onClick={handleSaveToArenaDeck}
            >
              {isSavedToArenaDeck ? "Saved" : "Create deck and save"}
            </Button>
            <p className="text-body-md text-on-surface-variant">
              This will create {arenaReviewDeckName} and save these missed
              questions.
            </p>
          </div>
        ) : null}

        {wrongQuestionIds.length > 0 &&
        !isLoadingDecks &&
        !decksError &&
        decks.length > 0 ? (
          <div className="mt-4 grid gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                disabled={isSavedToArenaDeck}
                isLoading={saveState.isSaving || isMutatingDeck}
                onClick={handleSaveToArenaDeck}
              >
                {isSavedToArenaDeck
                  ? "Saved"
                  : matchingArenaDeck
                    ? "Save to Arena review deck"
                    : "Create Arena review deck and save"}
              </Button>
              {matchingArenaDeck ? (
                <Link
                  className="font-button text-button text-secondary underline-offset-4 hover:underline"
                  href={`/flashcards/${matchingArenaDeck.id}`}
                >
                  Open Arena review deck
                </Link>
              ) : null}
            </div>

            <form className="grid gap-4" onSubmit={handleSaveWrongQuestions}>
              <Select
                label="Or choose another deck"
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
                options={decks.map((deck) => ({
                  label: deck.title ?? deck.name ?? "Untitled deck",
                  value: deck.id,
                }))}
                placeholder="Choose a deck"
                required
                value={deckId}
              />

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  disabled={
                    !deckId ||
                    wrongQuestionIds.length === 0 ||
                    isSavedToSelectedDeck
                  }
                  isLoading={saveState.isSaving}
                  type="submit"
                >
                  {isSavedToSelectedDeck ? "Saved" : "Save to selected deck"}
                </Button>
                {selectedDeck ? (
                  <Link
                    className="font-button text-button text-secondary underline-offset-4 hover:underline"
                    href={`/flashcards/${selectedDeck.id}`}
                  >
                    Open selected deck
                  </Link>
                ) : null}
              </div>
            </form>

            {saveState.message ? (
              <p className="text-sm font-semibold text-secondary" role="status">
                {saveState.message}
              </p>
            ) : null}
            {saveState.error ? (
              <p className="text-sm font-semibold text-error">
                {saveState.error}
              </p>
            ) : null}
          </div>
        ) : null}
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link href="/arena">
          <Button>Back to Arena</Button>
        </Link>
        <Link href="/flashcards">
          <Button variant="secondary">Manage Flashcards</Button>
        </Link>
      </div>
    </section>
  );
}
