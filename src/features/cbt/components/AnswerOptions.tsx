"use client";

import type { CbtAnswerOptions } from "@/src/types/cbt";

export function normalizeOptions(options: CbtAnswerOptions) {
  if (Array.isArray(options)) {
    return options.map((option, index) => {
      if (typeof option === "string") {
        return { label: option, value: option };
      }

      // CBT grading compares selectedAnswer with Question.correctAnswer. Seeded
      // object options use their one-based id for that stored answer value.
      const value =
        option.id ?? option.value ?? option.letter ?? String(index + 1);
      const text = option.text ?? option.label ?? option.letter ?? value;
      const label = option.letter ? `${option.letter}. ${text}` : text;

      return { label, value };
    });
  }

  return Object.entries(options).map(([value, label]) => ({ label, value }));
}

export function AnswerOptions({
  options,
  questionId,
  selectedAnswer,
  onSelect,
}: {
  options: CbtAnswerOptions;
  questionId: string;
  selectedAnswer?: string;
  onSelect: (questionId: string, answer: string) => void;
}) {
  return (
    <div className="mt-5 grid gap-3">
      {normalizeOptions(options).map((option, index) => {
        const isSelected = selectedAnswer === option.value;

        return (
          <button
            className={`rounded-lg border px-4 py-3 text-left transition-colors ${
              isSelected
                ? "border-secondary bg-secondary-container text-on-secondary-container shadow-[0_0_18px_rgba(0,227,253,0.22)]"
                : "border-outline-variant/70 bg-surface-container-low text-on-surface hover:border-secondary hover:bg-surface-container-high"
            }`}
            key={`${option.value}:${index}`}
            onClick={() => onSelect(questionId, option.value)}
            type="button"
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
