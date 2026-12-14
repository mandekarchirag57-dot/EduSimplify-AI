import { BookOpen, CheckCircle2 } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";

interface ExplanationSectionProps {
  simplifiedExplanation: string;
  keyTakeaways: string[];
}

export function ExplanationSection({
  simplifiedExplanation,
  keyTakeaways,
}: ExplanationSectionProps) {
  const paragraphs = simplifiedExplanation
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const copyPayload = [
    "Simplified Explanation:",
    simplifiedExplanation,
    "",
    "Key Takeaways:",
    ...keyTakeaways.map((item, idx) => `${idx + 1}. ${item}`),
  ].join("\n");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Simplified Explanation
            </h2>
            <p className="text-xs text-slate-500">
              Tailored to your selected learning level
            </p>
          </div>
        </div>
        <CopyButton text={copyPayload} label="Copy Explanation" />
      </div>

      <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
        {paragraphs.map((para, index) => (
          <p key={index}>{para}</p>
        ))}
      </div>

      {keyTakeaways.length > 0 && (
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/50 p-4 sm:p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-800">
            Key Takeaways
          </h3>
          <ul className="mt-3 space-y-2">
            {keyTakeaways.map((point, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
