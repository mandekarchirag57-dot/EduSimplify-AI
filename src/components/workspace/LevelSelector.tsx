"use client";

import { BookOpen, GraduationCap, Microscope } from "lucide-react";
import type { LearningLevel } from "@/types/learning";

interface LevelSelectorProps {
  value: LearningLevel;
  onChange: (level: LearningLevel) => void;
  disabled?: boolean;
}

const LEVELS: {
  id: LearningLevel;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  icon: typeof BookOpen;
  activeBorder: string;
  activeBg: string;
  iconColor: string;
}[] = [
  {
    id: "beginner",
    title: "Beginner",
    badge: "Basics & Intuition",
    description: "Simple English, short sentences, and everyday analogies.",
    highlights: [
      "Plain, jargon-free language",
      "Explains concepts from scratch",
      "Relatable everyday examples",
    ],
    icon: BookOpen,
    activeBorder: "border-emerald-500 ring-2 ring-emerald-500/20",
    activeBg: "bg-emerald-50/40",
    iconColor: "text-emerald-600",
  },
  {
    id: "intermediate",
    title: "Intermediate",
    badge: "Balanced Study",
    description:
      "Clear explanations with defined technical terms and practical use.",
    highlights: [
      "Technical terms with definitions",
      "Balanced depth & clarity",
      "Practical real-world examples",
    ],
    icon: GraduationCap,
    activeBorder: "border-blue-500 ring-2 ring-blue-500/20",
    activeBg: "bg-blue-50/40",
    iconColor: "text-blue-600",
  },
  {
    id: "expert",
    title: "Expert",
    badge: "Deep Technical",
    description:
      "Detailed technical explanations preserving full academic rigor.",
    highlights: [
      "Advanced domain terminology",
      "Deeper mechanisms & relationships",
      "High technical precision",
    ],
    icon: Microscope,
    activeBorder: "border-purple-500 ring-2 ring-purple-500/20",
    activeBg: "bg-purple-50/40",
    iconColor: "text-purple-600",
  },
];

export function LevelSelector({
  value,
  onChange,
  disabled = false,
}: LevelSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-800">
          Select Learning Level
        </label>
        <span className="text-xs text-slate-500">
          Adapts tone, vocabulary, and depth
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {LEVELS.map((level) => {
          const Icon = level.icon;
          const isSelected = value === level.id;
          return (
            <button
              key={level.id}
              type="button"
              disabled={disabled}
              onClick={() => onChange(level.id)}
              className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-150 ${
                isSelected
                  ? `${level.activeBorder} ${level.activeBg}`
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
              } disabled:cursor-not-allowed disabled:opacity-60`}
              aria-pressed={isSelected}
            >
              <div className="flex w-full items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={`h-5 w-5 ${level.iconColor}`} />
                  <span className="text-sm font-bold text-slate-900">
                    {level.title}
                  </span>
                </div>
                <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200">
                  {level.badge}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {level.description}
              </p>

              <ul className="mt-3 space-y-1 text-[11px] text-slate-500">
                {level.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-slate-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
    </div>
  );
}
