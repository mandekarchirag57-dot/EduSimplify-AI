"use client";

import { Eraser, Sparkles } from "lucide-react";

interface TextEditorProps {
  value: string;
  onChange: (value: string) => void;
  onLoadSample?: () => void;
  disabled?: boolean;
}

export function TextEditor({
  value,
  onChange,
  onLoadSample,
  disabled = false,
}: TextEditorProps) {
  const charCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="academic-content-input"
          className="text-sm font-semibold text-slate-800"
        >
          Academic Content
        </label>
        <div className="flex items-center gap-2">
          {onLoadSample && (
            <button
              type="button"
              disabled={disabled}
              onClick={onLoadSample}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100 disabled:opacity-50"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Load Sample Passage</span>
            </button>
          )}
          {value.length > 0 && (
            <button
              type="button"
              disabled={disabled}
              onClick={() => onChange("")}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              <Eraser className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      <textarea
        id="academic-content-input"
        rows={11}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste complex textbook paragraphs, research paper abstracts, or lecture notes here (minimum 30 characters)..."
        className="w-full resize-y rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-800 shadow-2xs transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 disabled:bg-slate-50"
      />

      <div className="flex flex-wrap items-center justify-between text-xs text-slate-500">
        <span>
          Minimum 30 characters required • Long documents are safely chunked
        </span>
        <span className="font-mono">
          {wordCount.toLocaleString()} words • {charCount.toLocaleString()}{" "}
          chars
        </span>
      </div>
    </div>
  );
}
