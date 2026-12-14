"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Cpu,
  FileText,
  PlusCircle,
  Sparkles,
  Trash2,
  Trophy,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { LevelBadge } from "@/components/ui/LevelBadge";
import {
  clearLearningHistory,
  deleteLearningSession,
  getLearningHistory,
  setActiveSession,
} from "@/lib/utils/storage";
import type { LearningSession } from "@/types/learning";

interface HealthStatus {
  configured: boolean;
  missingVars: string[];
  provider?: string;
  modelId: string;
  baseUrl: string;
}

function DashboardContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") ?? "overview";

  const [history, setHistory] = useState<LearningSession[]>([]);
  const [health, setHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      setHistory(getLearningHistory());
    });
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: HealthStatus) => setHealth(data))
      .catch(() => setHealth(null));
  }, []);

  const quizzesTaken = history.filter((s) => s.quizScore).length;
  const averageScore =
    quizzesTaken > 0
      ? Math.round(
          history.reduce((acc, s) => {
            if (!s.quizScore) return acc;
            return acc + (s.quizScore.correct / s.quizScore.total) * 100;
          }, 0) / quizzesTaken
        )
      : null;

  function handleDelete(id: string) {
    deleteLearningSession(id);
    setHistory(getLearningHistory());
  }

  function handleClearAll() {
    clearLearningHistory();
    setHistory([]);
  }

  const pageTitle =
    tab === "history"
      ? "My Learning History"
      : tab === "settings"
      ? "Settings & IBM Granite Status"
      : "Dashboard Overview";

  const pageSubtitle =
    tab === "history"
      ? "Revisit your simplified notes, glossaries, and quiz scores."
      : tab === "settings"
      ? "Check IBM watsonx.ai configuration and model settings."
      : "Track your simplified topics and launch a new study session.";

  return (
    <DashboardShell title={pageTitle} subtitle={pageSubtitle}>
      {tab === "overview" && (
        <div className="space-y-8">
          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total Sessions
                </span>
                <BookOpen className="h-4 w-4 text-blue-600" />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {history.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Saved locally in your browser
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Quizzes Completed
                </span>
                <CheckCircle2 className="h-4 w-4 text-purple-600" />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {quizzesTaken}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                5-question comprehension checks
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Average Quiz Score
                </span>
                <Trophy className="h-4 w-4 text-amber-500" />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {averageScore !== null ? `${averageScore}%` : "—"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {quizzesTaken > 0
                  ? "Across completed quizzes"
                  : "Complete a quiz to see your score"}
              </p>
            </div>
          </div>

          {/* Quick Action Banner */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white shadow-md sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                <Sparkles className="h-3.5 w-3.5" />
                <span>IBM Granite Simplification Agent</span>
              </div>
              <h2 className="mt-3 text-xl font-bold sm:text-2xl">
                Ready to simplify a difficult topic?
              </h2>
              <p className="mt-1.5 text-sm text-blue-100">
                Upload a PDF or paste academic notes, pick Beginner,
                Intermediate, or Expert, and get structured study material.
              </p>
            </div>
            <Link
              href="/workspace"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Start New Session</span>
            </Link>
          </div>

          {/* Recent Sessions */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Recent Learning Sessions
              </h3>
              {history.length > 0 && (
                <Link
                  href="/dashboard?tab=history"
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  View all
                </Link>
              )}
            </div>

            {history.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center">
                <FileText className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No learning sessions yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Your simplified explanations, glossaries, and quizzes will
                  appear here.
                </p>
                <Link
                  href="/workspace"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <span>Go to Learning Workspace</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="mt-4 divide-y divide-slate-100">
                {history.slice(0, 5).map((session) => (
                  <div
                    key={session.id}
                    className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate text-sm font-semibold text-slate-900">
                          {session.topicTitle}
                        </span>
                        <LevelBadge level={session.learningLevel} />
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium uppercase text-slate-600">
                          {session.sourceType}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(session.createdAt).toLocaleDateString()}
                        </span>
                        {session.quizScore && (
                          <span className="font-medium text-emerald-700">
                            Quiz: {session.quizScore.correct}/
                            {session.quizScore.total}
                          </span>
                        )}
                      </div>
                    </div>
                    <Link
                      href={`/results?id=${encodeURIComponent(session.id)}`}
                      onClick={() => setActiveSession(session)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <span>Open Results</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "history" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Saved Sessions ({history.length})
              </h2>
              <p className="text-xs text-slate-500">
                Click any session to review the simplified explanation,
                glossary, and quiz.
              </p>
            </div>
            {history.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-slate-600">
                Your learning history is empty.
              </p>
              <Link
                href="/workspace"
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <span>Create First Session</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {history.map((session) => (
                <div
                  key={session.id}
                  className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-sm font-semibold text-slate-900">
                        {session.topicTitle}
                      </span>
                      <LevelBadge level={session.learningLevel} />
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                      {session.result.simplifiedExplanation}
                    </p>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-400">
                      <span>{new Date(session.createdAt).toLocaleString()}</span>
                      {session.fileName && <span>PDF: {session.fileName}</span>}
                      {session.quizScore && (
                        <span className="font-semibold text-emerald-700">
                          Score: {session.quizScore.correct}/
                          {session.quizScore.total}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/results?id=${encodeURIComponent(session.id)}`}
                      onClick={() => setActiveSession(session)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <span>Open</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(session.id)}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      aria-label={`Delete ${session.topicTitle}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "settings" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  OpenRouter &amp; IBM Granite Configuration
                </h2>
                <p className="text-xs text-slate-500">
                  Server-side environment verification (credentials are never
                  exposed to the browser).
                </p>
              </div>
            </div>

            {health === null ? (
              <p className="mt-4 text-sm text-slate-500">
                Checking server configuration...
              </p>
            ) : health.configured ? (
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>OpenRouter IBM Granite credentials are configured.</span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-emerald-700">
                  <p>
                    <strong>API Base URL:</strong> {health.baseUrl}
                  </p>
                  <p>
                    <strong>Granite Model ID:</strong> {health.modelId}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <div className="flex items-center gap-2 font-semibold">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <span>OpenRouter API key is not yet configured.</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-amber-800">
                  Add the following variables to your{" "}
                  <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
                    .env.local
                  </code>{" "}
                  file and restart the development server:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 font-mono text-xs text-amber-900">
                  {health.missingVars.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
          Loading dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
