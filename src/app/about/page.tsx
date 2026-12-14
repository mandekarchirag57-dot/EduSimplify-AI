import Link from "next/link";
import { ArrowRight, BookOpen, Cpu, Layers, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-xs font-semibold text-purple-700">
          <span>IBM SkillsBuild – AICTE 2026 • Problem Statement 19 / 24</span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          About EduSimplify AI
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          EduSimplify AI is a Course Content Simplification Agent built to help
          students turn dense textbooks, lecture notes, and academic PDFs into
          clear, structured, and verifiable study materials.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <Cpu className="h-6 w-6 text-blue-600" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              IBM Granite via OpenRouter
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              All simplifications, practical examples, glossaries, and quizzes
              are generated server-side using IBM Granite foundation models
              through the OpenRouter chat completions API.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <Layers className="h-6 w-6 text-purple-600" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              Three Learning Levels
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Choose Beginner for simple everyday language, Intermediate for
              balanced definitions, or Expert for full technical depth while
              preserving original meaning.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <BookOpen className="h-6 w-6 text-indigo-600" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              Active Learning &amp; Quizzes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every session generates real-world examples, a structured
              technical glossary, and an interactive 5-question multiple-choice
              quiz with instant scoring and explanations.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <ShieldCheck className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              Security &amp; Privacy First
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              IBM Cloud credentials stay strictly on the server in environment
              variables. Uploaded PDFs are validated (max 10 MB) and processed
              safely without exposing secrets.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/workspace"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
          >
            <span>Launch Learning Workspace</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <span>Go to Dashboard</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
