"use client";

import { useState } from "react";
import { BookMarked, Search } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import type { GlossaryItem } from "@/types/learning";

interface GlossarySectionProps {
  glossary: GlossaryItem[];
}

export function GlossarySection({ glossary }: GlossarySectionProps) {
  const [query, setQuery] = useState("");

  const filtered = glossary.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.term.toLowerCase().includes(q) ||
      item.simpleDefinition.toLowerCase().includes(q) ||
      item.explanation.toLowerCase().includes(q)
    );
  });

  const copyPayload = glossary
    .map((item) => {
      const lines = [
        `${item.term}: ${item.simpleDefinition}`,
        `Explanation: ${item.explanation}`,
      ];
      if (item.example) lines.push(`Example: ${item.example}`);
      return lines.join("\n");
    })
    .join("\n\n");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <BookMarked className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Important Terminology ({glossary.length})
            </h2>
            <p className="text-xs text-slate-500">
              Technical terms with simple definitions and explanations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter terms..."
              aria-label="Filter glossary terms"
              className="w-40 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:w-48"
            />
          </div>
          <CopyButton text={copyPayload} label="Copy Glossary" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-5 text-center text-sm text-slate-500">
          No glossary terms match &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {filtered.map((item, index) => (
            <div
              key={`${item.term}-${index}`}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition-colors hover:border-purple-200"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-purple-700">
                  {item.term}
                </h3>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-slate-800 sm:text-sm">
                {item.simpleDefinition}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.explanation}
              </p>
              {item.example && (
                <div className="mt-2.5 rounded-lg bg-purple-50/60 px-3 py-2 text-xs text-purple-900">
                  <span className="font-semibold">Example:</span> {item.example}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
