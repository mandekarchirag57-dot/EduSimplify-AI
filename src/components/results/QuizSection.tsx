"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import { calculateQuizScore } from "@/lib/utils/quiz";
import type { QuizQuestion } from "@/types/learning";

interface QuizSectionProps {
  questions: QuizQuestion[];
  initialScore?: {
    correct: number;
    total: number;
    submittedAt: string;
  };
  onScoreCalculated?: (correct: number, total: number) => void;
}

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

export function QuizSection({
  questions,
  initialScore,
  onScoreCalculated,
}: QuizSectionProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === questions.length && questions.length > 0;
  const scoreResult = submitted
    ? calculateQuizScore(questions, selectedAnswers)
    : null;

  function handleSelect(questionId: number, optionIndex: number) {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  }

  function handleSubmit() {
    if (!allAnswered) return;
    const result = calculateQuizScore(questions, selectedAnswers);
    setSubmitted(true);
    onScoreCalculated?.(result.correct, result.total);
  }

  function handleRetake() {
    setSelectedAnswers({});
    setSubmitted(false);
  }

  const copyPayload = questions
    .map((q, idx) => {
      const opts = q.options
        .map((opt, optIdx) => `  ${OPTION_LABELS[optIdx]}. ${opt}`)
        .join("\n");
      return `Q${idx + 1}: ${q.question}\n${opts}\nAnswer: ${OPTION_LABELS[q.correctIndex]}. ${q.options[q.correctIndex]}\nExplanation: ${q.explanation}`;
    })
    .join("\n\n");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Comprehension Quiz ({questions.length} Questions)
            </h2>
            <p className="text-xs text-slate-500">
              Select one option per question and submit to check your score
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!submitted && initialScore && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Last score: {initialScore.correct}/{initialScore.total}
            </span>
          )}
          <CopyButton text={copyPayload} label="Copy Quiz" />
        </div>
      </div>

      {submitted && scoreResult && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-blue-50 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-amber-500 shadow-2xs">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Quiz Score: {scoreResult.correct} / {scoreResult.total} (
                {scoreResult.percentage}%)
              </p>
              <p className="text-xs text-slate-600">
                {scoreResult.percentage >= 80
                  ? "Excellent mastery of this topic!"
                  : scoreResult.percentage >= 60
                  ? "Good understanding. Review the explanations below for any missed questions."
                  : "Review the simplified explanation and answer explanations below, then retake the quiz."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Retake Quiz</span>
          </button>
        </div>
      )}

      <div className="mt-6 space-y-6">
        {questions.map((question, qIndex) => {
          const userChoice = selectedAnswers[question.id];
          return (
            <div
              key={question.id}
              className="rounded-xl border border-slate-200/90 bg-slate-50/40 p-4 sm:p-5"
            >
              <p className="text-sm font-semibold text-slate-900">
                <span className="mr-2 text-blue-600">Q{qIndex + 1}.</span>
                {question.question}
              </p>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {question.options.map((option, optIndex) => {
                  const isSelected = userChoice === optIndex;
                  const isCorrectOption = question.correctIndex === optIndex;

                  let optionStyle =
                    "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/40";

                  if (submitted) {
                    if (isCorrectOption) {
                      optionStyle =
                        "border-emerald-400 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-400/40";
                    } else if (isSelected && !isCorrectOption) {
                      optionStyle =
                        "border-red-300 bg-red-50 text-red-900 ring-1 ring-red-300/40";
                    } else {
                      optionStyle =
                        "border-slate-200 bg-white/60 text-slate-500 opacity-80";
                    }
                  } else if (isSelected) {
                    optionStyle =
                      "border-blue-500 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20";
                  }

                  return (
                    <button
                      key={optIndex}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(question.id, optIndex)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all sm:text-sm ${optionStyle} disabled:cursor-default`}
                    >
                      <span className="flex items-start gap-2">
                        <span className="font-bold text-slate-500">
                          {OPTION_LABELS[optIndex]}.
                        </span>
                        <span>{option}</span>
                      </span>

                      {submitted && isCorrectOption && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {submitted && isSelected && !isCorrectOption && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-slate-900">
                    Explanation:
                  </span>{" "}
                  {question.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs text-slate-500">
            Answered {answeredCount} of {questions.length} questions
          </span>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Submit Quiz</span>
          </button>
        </div>
      )}
    </section>
  );
}
