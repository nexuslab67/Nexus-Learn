"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/Button";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { useCbtAttempt } from "@/src/features/cbt/hooks/useCbtAttempt";
import { CbtProgress } from "./CbtProgress";
import { QuestionCard } from "./QuestionCard";

export function CbtAttemptRunner({ attemptId }: { attemptId: string }) {
  const router = useRouter();
  const {
    error,
    isLoading,
    isSubmitting,
    questions,
    selectedAnswers,
    selectAnswer,
    submitAttempt,
    title,
  } = useCbtAttempt(attemptId);

  async function handleSubmit() {
    try {
      await submitAttempt();
      router.push(`/cbt/${attemptId}/result`);
    } catch {
      // useCbtAttempt exposes a readable error.
    }
  }

  if (isLoading) {
    return <LoadingState message="Loading CBT attempt..." />;
  }

  if (error) {
    return <ErrorState message={error} title="Attempt unavailable" />;
  }

  if (questions.length === 0) {
    return (
      <EmptyState
        message="Start a new CBT attempt to load questions."
        title="No questions available"
      />
    );
  }

  const answered = Object.keys(selectedAnswers).length;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          CBT Attempt
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-primary">{title}</h1>
      </header>

      <CbtProgress answered={answered} total={questions.length} />

      <div className="grid gap-4">
        {questions.map((question, index) => (
          <QuestionCard
            index={index}
            key={question.id}
            onSelect={selectAnswer}
            question={question}
            selectedAnswer={selectedAnswers[question.id]}
            total={questions.length}
          />
        ))}
      </div>

      <div className="sticky bottom-0 rounded-lg border border-secondary/25 bg-surface-primary/95 p-4 shadow-[0_-18px_45px_rgba(0,0,0,0.32)] backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-on-surface-variant">
            {answered} of {questions.length} answered
          </p>
          <Button isLoading={isSubmitting} onClick={handleSubmit}>
            Submit attempt
          </Button>
        </div>
      </div>
    </section>
  );
}
