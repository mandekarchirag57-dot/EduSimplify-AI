"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  PlusCircle,
  Trophy,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { ExamplesSection } from "@/components/results/ExamplesSection";
import { ExplanationSection } from "@/components/results/ExplanationSection";
import { GlossarySection } from "@/components/results/GlossarySection";
import { QuizSection } from "@/components/results/QuizSection";
import { CopyButton } from "@/components/ui/CopyButton";
import { LevelBadge } from "@/components/ui/LevelBadge";
import {
  getActiveSession,
  getSessionById,
  updateSessionQuizScore,
} from "@/lib/utils/storage";
import type { LearningSession } from "@/types/learning";

function ResultsContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("id");

  const [session, setSession] = useState<LearningSession | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);

  useEffect(() => {
    Promise.resolve().then(() => {
      const found = sessionId
        ? getSessionById(sessionId) ?? getActiveSession()
        : getActiveSession();
      setSession(found);
      setLoaded(true);
    });
  }, [sessionId]);

  function handleQuizScored(correct: number, total: number) {
    if (!session) return;
    const updated = updateSessionQuizScore(session.id, correct, total);
    if (updated) {
      setSession(updated);
    }
  }

  if (!loaded) {
    return (
      <DashboardShell title="Learning Results">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Loading learning session...
        </div>
      </DashboardShell>
    );
  }

  if (!session) {
    return (
      <DashboardShell title="Learning Results">
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <FileText className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 text-base font-bold text-slate-900">
            No learning session found
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Start a new session in the Learning Workspace or open one from your
            Dashboard history.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/workspace"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white"
            >
              <PlusCircle className="h-4 w-4" />
              <span>New Learning Session</span>
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </DashboardShell>
    );
  }

  const { result } = session;
  const fullNotesText = [
    `Topic: ${session.topicTitle}`,
    `Learning Level: ${session.learningLevel.toUpperCase()}`,
    "",
    "--- SIMPLIFIED EXPLANATION ---",
    result.simplifiedExplanation,
    "",
    "--- KEY TAKEAWAYS ---",
    ...result.keyTakeaways.map((t, i) => `${i + 1}. ${t}`),
    "",
    "--- PRACTICAL EXAMPLES ---",
    ...result.practicalExamples.map(
      (ex, i) =>
        `${i + 1}. ${ex.title}\nScenario: ${ex.scenario}\nExplanation: ${ex.explanation}`
    ),
    "",
    "--- IMPORTANT TERMINOLOGY ---",
    ...result.glossary.map(
      (g) =>
        `${g.term}: ${g.simpleDefinition}\nExplanation: ${g.explanation}${
          g.example ? `\nExample: ${g.example}` : ""
        }`
    ),
  ].join("\n");

  return (
    <DashboardShell
      title={session.topicTitle}
      subtitle="Simplified study guide, practical examples, glossary, and interactive quiz."
    >
      <div className="space-y-6">
        {/* Session Summary Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <LevelBadge level={session.learningLevel} />
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium uppercase text-slate-600">
                  {session.sourceType}
                </span>
                {session.fileName && (
                  <span className="text-xs text-slate-500">
                    {session.fileName}
                  </span>
                )}
                {session.quizScore && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <Trophy className="h-3 w-3" />
                    Score: {session.quizScore.correct}/
                    {session.quizScore.total}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                <span>
                  Generated on {new Date(session.createdAt).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={fullNotesText} label="Copy All Notes" />
              <button
                type="button"
                onClick={() => setShowOriginal((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                <span>{showOriginal ? "Hide Source" : "View Source"}</span>
                {showOriginal ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {showOriginal && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Original Source Content
              </p>
              <p className="mt-2 max-h-64 overflow-y-auto whitespace-pre-wrap text-xs leading-relaxed text-slate-700">
                {session.originalText}
              </p>
            </div>
          )}
        </div>

        {/* Simplified Explanation */}
        <ExplanationSection
          simplifiedExplanation={result.simplifiedExplanation}
          keyTakeaways={result.keyTakeaways}
        />

        {/* Practical Examples */}
        <ExamplesSection examples={result.practicalExamples} />

        {/* Technical Glossary */}
        <GlossarySection glossary={result.glossary} />

        {/* Interactive Quiz */}
        <QuizSection
          questions={result.quiz}
          initialScore={session.quizScore}
          onScoreCalculated={handleQuizScored}
        />
      </div>
    </DashboardShell>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
          Loading results...
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
