"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  FileText,
  Loader2,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { LevelSelector } from "@/components/workspace/LevelSelector";
import { PdfDropzone } from "@/components/workspace/PdfDropzone";
import { TextEditor } from "@/components/workspace/TextEditor";
import { saveLearningSession } from "@/lib/utils/storage";
import type {
  InputSourceType,
  LearningLevel,
  LearningSession,
  PdfExtractionResult,
  SimplifiedLearningContent,
} from "@/types/learning";

const SAMPLE_TOPIC = "Neural Network Backpropagation & Gradient Descent";
const SAMPLE_TEXT = `Backpropagation is a supervised learning algorithm used to train artificial neural networks by minimizing a differentiable loss function. During the forward pass, input activations propagate through successive affine transformations and nonlinear activation functions to produce a predicted output. The discrepancy between the predicted output and the ground-truth target is quantified by a scalar loss value. During the backward pass, backpropagation recursively applies the chain rule of multivariable calculus from the output layer back toward the input layer to compute the exact partial derivative of the loss with respect to every weight and bias parameter. Optimization algorithms such as stochastic gradient descent (SGD) or Adam then update each parameter in the opposite direction of its gradient, scaled by a learning rate hyperparameter, iteratively reducing the loss across training epochs.`;

export default function WorkspacePage() {
  const router = useRouter();

  const [sourceType, setSourceType] = useState<InputSourceType>("text");
  const [topicTitle, setTopicTitle] = useState("");
  const [content, setContent] = useState("");
  const [fileName, setFileName] = useState<string | undefined>(undefined);
  const [learningLevel, setLearningLevel] =
    useState<LearningLevel>("beginner");

  const [isSimplifying, setIsSimplifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleLoadSample() {
    setSourceType("text");
    setFileName(undefined);
    setTopicTitle(SAMPLE_TOPIC);
    setContent(SAMPLE_TEXT);
    setErrorMessage(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (topicTitle.trim().length < 2) {
      setErrorMessage("Please enter a topic title (at least 2 characters).");
      return;
    }

    if (content.trim().length < 30) {
      setErrorMessage(
        "Please provide at least 30 characters of academic content to simplify."
      );
      return;
    }

    setIsSimplifying(true);
    try {
      const response = await fetch("/api/simplify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicTitle: topicTitle.trim(),
          content: content.trim(),
          learningLevel,
          sourceType,
          fileName,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(
          data.error || "Unable to simplify content. Please try again."
        );
        return;
      }

      const session: LearningSession = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        topicTitle: topicTitle.trim(),
        sourceType,
        fileName,
        originalText: content.trim(),
        learningLevel,
        result: data.result as SimplifiedLearningContent,
      };

      saveLearningSession(session);
      router.push(`/results?id=${encodeURIComponent(session.id)}`);
    } catch {
      setErrorMessage(
        "Network error while contacting the simplification server."
      );
    } finally {
      setIsSimplifying(false);
    }
  }

  return (
    <DashboardShell
      title="Learning Workspace"
      subtitle="Paste academic notes or upload a PDF, choose your level, and simplify with IBM Granite."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Source Type Switcher */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-4">
            <button
              type="button"
              onClick={() => setSourceType("text")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                sourceType === "text"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>Manual Text Input</span>
            </button>

            <button
              type="button"
              onClick={() => setSourceType("pdf")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                sourceType === "pdf"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              <UploadCloud className="h-4 w-4" />
              <span>Upload Academic PDF</span>
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {/* Topic Title */}
            <div className="space-y-1.5">
              <label
                htmlFor="topic-title-input"
                className="text-sm font-semibold text-slate-800"
              >
                Topic Title
              </label>
              <input
                id="topic-title-input"
                type="text"
                value={topicTitle}
                disabled={isSimplifying}
                onChange={(e) => setTopicTitle(e.target.value)}
                placeholder="e.g., Quantum Entanglement, Neural Network Backpropagation, Operating System Deadlocks"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              />
            </div>

            {sourceType === "pdf" ? (
              <PdfDropzone
                extractedText={content}
                fileName={fileName}
                disabled={isSimplifying}
                onExtracted={(res: PdfExtractionResult) => {
                  setContent(res.text);
                  setFileName(res.fileName);
                  setErrorMessage(null);
                  if (!topicTitle.trim()) {
                    const cleanName = res.fileName
                      .replace(/\.pdf$/i, "")
                      .replace(/[_-]+/g, " ")
                      .trim();
                    if (cleanName) setTopicTitle(cleanName);
                  }
                }}
                onTextChange={setContent}
                onClear={() => {
                  setContent("");
                  setFileName(undefined);
                }}
              />
            ) : (
              <TextEditor
                value={content}
                onChange={setContent}
                onLoadSample={handleLoadSample}
                disabled={isSimplifying}
              />
            )}
          </div>
        </div>

        {/* Learning Level Selection */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
          <LevelSelector
            value={learningLevel}
            onChange={setLearningLevel}
            disabled={isSimplifying}
          />
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={isSimplifying}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSimplifying ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Simplifying with IBM Granite...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Simplify Content</span>
              </>
            )}
          </button>
        </div>
      </form>
    </DashboardShell>
  );
}
