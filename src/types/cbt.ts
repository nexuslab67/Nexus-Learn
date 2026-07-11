export interface CbtAnswerOptionObject {
  id?: string;
  letter?: string;
  text?: string;
  label?: string;
  value?: string;
  isCorrect?: boolean;
}

export type CbtAnswerOptions =
  | string[]
  | Record<string, string>
  | CbtAnswerOptionObject[];

export interface CbtQuestion {
  id: string;
  text: string;
  options: CbtAnswerOptions;
  correctAnswer?: string;
  subjectId?: string | null;
  topicId?: string | null;
}

export interface CbtAttempt {
  id: string;
  quizId: string;
  userId?: string;
  score?: number;
  total?: number;
  startedAt?: string;
  submittedAt?: string | null;
  questions?: CbtQuestion[];
  quiz?: {
    id: string;
    title: string;
    description?: string | null;
  };
  answers?: CbtSubmittedAnswer[];
}

export interface CbtSubmittedAnswer {
  id?: string;
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  question?: CbtQuestion;
}

export interface CbtAnswerInput {
  questionId: string;
  selectedAnswer: string;
}

export interface SubmitCbtAttemptInput {
  answers: CbtAnswerInput[];
}

export interface StartCbtAttemptResponse {
  attempt: CbtAttempt;
  title: string;
  questions: CbtQuestion[];
}

export interface SubmitCbtAttemptResponse {
  attempt: CbtAttempt;
  score: number;
  total: number;
  wrongQuestionIds: string[];
}
