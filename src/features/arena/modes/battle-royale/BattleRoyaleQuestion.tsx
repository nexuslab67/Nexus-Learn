"use client";

import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { normalizeAnswerOptions } from "../shared/gameplay-utils";
import type { BattleRoyaleQuestionPayload } from "./useBattleRoyaleGame";

export function BattleRoyaleQuestion({
  canAnswer,
  onSelect,
  questionPayload,
  selectedOption,
  submittedOption,
  timeRemaining,
}: {
  canAnswer: boolean;
  onSelect: (answer: string) => void;
  questionPayload: BattleRoyaleQuestionPayload;
  selectedOption: string | null;
  submittedOption: string | null;
  timeRemaining: number | null;
}) {
  return (
    <Card className="border-secondary/25 bg-surface-primary/95">
      {timeRemaining !== null ? <div className="mb-5"><div className={`flex items-center justify-between text-sm font-bold ${timeRemaining <= 5 ? "text-error" : "text-secondary"}`}><span>Time remaining</span><span>{submittedOption ? "Answer locked" : `${timeRemaining}s`}</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-container-high"><div className={`h-full rounded-full transition-[width] duration-1000 ease-linear ${timeRemaining <= 5 ? "bg-error" : "bg-secondary"}`} style={{ width: `${Math.max(0, Math.min(100, (timeRemaining / (questionPayload.presetConfig?.secondsPerQuestion ?? 15)) * 100))}%` }} /></div></div> : null}
      <span className="font-label-sm text-label-sm text-secondary">
        Survival question {questionPayload.currentQuestionIndex + 1} of{" "}
        {questionPayload.totalQuestions}
      </span>
      <h2 className="mt-3 font-h3 text-h3 text-primary">
        {questionPayload.question.text}
      </h2>
      <div className="mt-5 grid gap-3">
        {normalizeAnswerOptions(questionPayload.question.options).map((option) => {
          const isSelected =
            selectedOption === option.value || submittedOption === option.value;

          return (
            <Button
              className={`justify-start ${
                isSelected ? "ring-2 ring-secondary shadow-[0_0_16px_rgba(0,227,253,0.22)]" : ""
              }`}
              disabled={!canAnswer || submittedOption !== null}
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
