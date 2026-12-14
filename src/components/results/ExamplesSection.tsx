import { Lightbulb } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import type { PracticalExample } from "@/types/learning";

interface ExamplesSectionProps {
  examples: PracticalExample[];
}

export function ExamplesSection({ examples }: ExamplesSectionProps) {
  const copyPayload = examples
    .map(
      (ex, idx) =>
        `${idx + 1}. ${ex.title}\nScenario: ${ex.scenario}\nExplanation: ${ex.explanation}`
    )
    .join("\n\n");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Practical Real-World Examples
            </h2>
            <p className="text-xs text-slate-500">
              Concrete scenarios grounded in your source material
            </p>
          </div>
        </div>
        <CopyButton text={copyPayload} label="Copy Examples" />
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {examples.map((example, index) => (
          <div
            key={`${example.title}-${index}`}
            className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/50 p-4 transition-colors hover:border-blue-200"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-100 text-xs font-bold text-blue-700">
                  {index + 1}
                </span>
                <CopyButton
                  text={`${example.title}\nScenario: ${example.scenario}\nExplanation: ${example.explanation}`}
                  label="Copy"
                  className="px-2 py-1 text-[11px]"
                />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">
                {example.title}
              </h3>
              <p className="mt-2 text-xs font-medium text-blue-700">
                Scenario: <span className="font-normal text-slate-700">{example.scenario}</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {example.explanation}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
