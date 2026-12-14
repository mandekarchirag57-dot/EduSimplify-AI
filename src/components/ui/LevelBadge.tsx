import type { LearningLevel } from "@/types/learning";

const LEVEL_STYLES: Record<
  LearningLevel,
  { label: string; classes: string }
> = {
  beginner: {
    label: "Beginner",
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  intermediate: {
    label: "Intermediate",
    classes: "bg-blue-50 text-blue-700 border-blue-200",
  },
  expert: {
    label: "Expert",
    classes: "bg-purple-50 text-purple-700 border-purple-200",
  },
};

export function LevelBadge({ level }: { level: LearningLevel }) {
  const style = LEVEL_STYLES[level];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.classes}`}
    >
      {style.label}
    </span>
  );
}
