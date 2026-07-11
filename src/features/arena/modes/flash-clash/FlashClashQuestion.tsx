"use client";

import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { normalizeAnswerOptions } from "../shared/gameplay-utils";
import type { FlashClashQuestionPayload } from "./useFlashClashGame";

export function FlashClashQuestion({
  canSubmit,
  onSelect,
  questionPayload,
  selectedOption,
  submittedOption,
}: {
  canSubmit: boolean;
  onSelect: (answer: string) => void;
  questionPayload: FlashClashQuestionPayload;
  selectedOption: string | null;
  submittedOption: string | null;
}) {
  const options = normalizeAnswerOptions(questionPayload.question.options);

  return (
    <Card className="border-secondary/25 bg-surface-primary/95">
      <span className="font-label-sm text-label-sm text-secondary">
        Question {questionPayload.currentQuestionIndex + 1} of{" "}
        {questionPayload.totalQuestions}
      </span>
      <h2 className="mt-3 font-h3 text-h3 text-primary">
        {questionPayload.question.text}
      </h2>
      <div className="mt-5 grid gap-3">
        {options.map((option) => {
          const isSelected =
            selectedOption === option.value || submittedOption === option.value;
          
          return (
            <Button
              className={`justify-start ${
                isSelected ? "ring-2 ring-secondary shadow-[0_0_16px_rgba(0,227,253,0.22)]" : ""
              }`}
              disabled={!canSubmit || submittedOption !== null}
              key={option.value}
              onClick={() => onSelect(option.value)}
              variant={isSelected ? "secondary" : "ghost"}
            >
              {option.label}
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
