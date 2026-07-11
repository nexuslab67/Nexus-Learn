import { Card } from "@/src/components/ui/Card";
import type { CbtSubmittedAnswer } from "@/src/types/cbt";

export function WrongQuestions({
  wrongAnswers,
}: {
  wrongAnswers: CbtSubmittedAnswer[];
}) {
  if (wrongAnswers.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-4">
      <h2 className="font-h3 text-h3 text-primary">Wrong questions</h2>
      {wrongAnswers.map((answer, index) => (
        <Card className="border-error/25 bg-error-container/30" key={answer.questionId}>
          <span className="font-label-sm text-label-sm text-secondary">
            Missed question {index + 1}
          </span>
          <h3 className="mt-3 font-semibold text-primary">
            {answer.question?.text ?? "Question unavailable"}
          </h3>
          <div className="mt-3 grid gap-2 text-body-md text-on-surface-variant">
            <p>Your answer: {answer.selectedAnswer}</p>
            {answer.question?.correctAnswer ? (
              <p>Correct answer: {answer.question.correctAnswer}</p>
            ) : null}
          </div>
        </Card>
      ))}
    </div>
  );
}
