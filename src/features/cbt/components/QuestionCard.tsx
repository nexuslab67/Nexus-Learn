"use client";

import { Card } from "@/src/components/ui/Card";
import type { CbtQuestion } from "@/src/types/cbt";
import { AnswerOptions } from "./AnswerOptions";

export function QuestionCard({
  index,
  question,
  selectedAnswer,
  total,
  onSelect,
}: {
  index: number;
  question: CbtQuestion;
  selectedAnswer?: string;
  total: number;
  onSelect: (questionId: string, answer: string) => void;
}) {
  return (
    <Card className="border-outline-variant/70 bg-surface-primary/95">
      <span className="font-label-sm text-label-sm text-secondary">
        Question {index + 1} of {total}
      </span>
      <h2 className="mt-3 font-h3 text-h3 text-primary">{question.text}</h2>
      <AnswerOptions
        onSelect={onSelect}
        options={question.options}
        questionId={question.id}
        selectedAnswer={selectedAnswer}
      />
    </Card>
  );
}
