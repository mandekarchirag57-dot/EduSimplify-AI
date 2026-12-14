import type { QuizQuestion } from "@/types/learning";

export interface QuizScoreResult {
  correct: number;
  total: number;
  percentage: number;
}

export function calculateQuizScore(
  questions: QuizQuestion[],
  selectedAnswers: Record<number, number>
): QuizScoreResult {
  const total = questions.length;
  if (total === 0) {
    return { correct: 0, total: 0, percentage: 0 };
  }

  let correct = 0;
  for (const q of questions) {
    if (selectedAnswers[q.id] === q.correctIndex) {
      correct += 1;
    }
  }

  return {
    correct,
    total,
    percentage: Math.round((correct / total) * 100),
  };
}
