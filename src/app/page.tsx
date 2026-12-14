import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  FileText,
  GraduationCap,
  Layers,
  Lightbulb,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { BrandLogo } from "@/components/layout/BrandLogo";

const FEATURES = [
  {
    icon: UploadCloud,
    title: "PDF & Text Input",
    description:
      "Upload academic PDFs up to 10 MB or paste lecture notes, textbook chapters, and research excerpts directly.",
    accent: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    icon: Layers,
    title: "3 Adaptive Learning Levels",
    description:
      "Switch between Beginner, Intermediate, and Expert explanations tailored to your current background.",
    accent: "bg-purple-50 text-purple-600 border-purple-100",
  },
  {
    icon: Lightbulb,
    title: "Practical Real-World Examples",
    description:
      "Understand abstract theory faster with concrete, relatable examples grounded in your source material.",
    accent: "bg-indigo-50 text-indigo-600 border-indigo-100",
  },
  {
    icon: BookOpen,
    title: "Technical Glossary",
    description:
      "Every key term is extracted with a simple definition, clear explanation, and helpful context.",
    accent: "bg-sky-50 text-sky-600 border-sky-100",
  },
  {
    icon: CheckCircle2,
    title: "Interactive 5-Question Quiz",
    description:
      "Test your comprehension immediately with 5 multiple-choice questions, instant scoring, and explanations.",
    accent: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  {
    icon: Cpu,
    title: "Powered by IBM Granite",
    description:
      "Built on IBM Granite foundation models via OpenRouter to preserve academic accuracy without fabricated facts.",
    accent: "bg-violet-50 text-violet-600 border-violet-100",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Upload PDF or Paste Text",
    description:
      "Bring any complex lecture note, research paper, or textbook section into the Learning Workspace.",
  },
  {
    step: "02",
    title: "Choose Your Learning Level",
    description:
      "Select Beginner for everyday language, Intermediate for balanced study, or Expert for deep technical rigor.",
  },
  {
    step: "03",
    title: "IBM Granite Simplifies Content",
    description:
      "Our watsonx.ai pipeline generates a clear explanation, real-world examples, a glossary, and a 5-question quiz.",
  },
  {
    step: "04",
    title: "Review, Practice & Copy",
    description:
      "Study the structured results dashboard, take the interactive quiz, and copy notes for revision.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-blue-50/60 via-white to-purple-50/40 py-20 sm:py-28">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-200/25 blur-3xl" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-purple-600" />
                <span>IBM SkillsBuild – AICTE 2026 • Powered by IBM Granite</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Complex Concepts.{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Simple Understanding.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                EduSimplify AI transforms dense textbooks, research papers, and
                academic PDFs into clear explanations, real-world examples,
                technical glossaries, and interactive quizzes tailored to your
                learning level.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/workspace"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 shadow-2xs transition-all hover:border-blue-200 hover:bg-slate-50 sm:w-auto"
                >
                  <GraduationCap className="h-4 w-4 text-blue-600" />
                  <span>Open Dashboard</span>
                </Link>
              </div>
            </div>

            {/* Preview Card */}
            <div className="mx-auto mt-16 max-w-4xl rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
              <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                    <FileText className="h-4 w-4" />
                    <span>Source Input</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    &ldquo;Backpropagation computes the gradient of the loss
                    function with respect to each weight via the chain rule...&rdquo;
                  </p>
                </div>

                <div className="rounded-xl border border-purple-100 bg-purple-50/50 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-600">
                    <BrainCircuit className="h-4 w-4" />
                    <span>Beginner Level</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-700">
                    Think of backpropagation like checking which ingredient made
                    a recipe too salty, then adjusting that exact ingredient next
                    time.
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Instant Mastery</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-700">
                    Includes practical examples, key terms glossary, and a
                    5-question interactive quiz with explanations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Built for Real Academic Understanding
              </h2>
              <p className="mt-4 text-base text-slate-600">
                Every output is structured to help students grasp difficult
                subjects without losing accuracy.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                  >
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${feature.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="border-t border-slate-100 bg-slate-50/70 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                How EduSimplify AI Works
              </h2>
              <p className="mt-4 text-base text-slate-600">
                From dense lecture notes to interactive mastery in four simple
                steps.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/workspace"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95"
              >
                <span>Start Your First Learning Session</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <BrandLogo href="/" showTagline compact />
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600">
            <Link href="/dashboard" className="hover:text-blue-600">
              Dashboard
            </Link>
            <Link href="/workspace" className="hover:text-blue-600">
              Learning Workspace
            </Link>
            <Link href="/about" className="hover:text-blue-600">
              About
            </Link>
          </div>
          <p className="text-xs text-slate-500">
            IBM SkillsBuild – AICTE 2026 • Problem Statement 19 / 24
          </p>
        </div>
      </footer>
    </div>
  );
}
