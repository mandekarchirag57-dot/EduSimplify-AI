"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Trash2,
  UploadCloud,
} from "lucide-react";
import type { PdfExtractionResult } from "@/types/learning";

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

interface PdfDropzoneProps {
  extractedText: string;
  fileName?: string;
  onExtracted: (result: PdfExtractionResult) => void;
  onTextChange: (text: string) => void;
  onClear: () => void;
  disabled?: boolean;
}

export function PdfDropzone({
  extractedText,
  fileName,
  onExtracted,
  onTextChange,
  onClear,
  disabled = false,
}: PdfDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function processFile(file: File) {
    setError(null);

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setError("Invalid file format. Please upload a .pdf document.");
      return;
    }

    if (file.size === 0) {
      setError("The selected PDF file is empty.");
      return;
    }

    if (file.size > MAX_BYTES) {
      setError("File size exceeds the 10 MB limit. Please choose a smaller PDF.");
      return;
    }

    setIsExtracting(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/extract-pdf", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Could not extract text from this PDF.");
        return;
      }

      const result = data as PdfExtractionResult;
      setPageCount(result.pageCount);
      onExtracted(result);
    } catch {
      setError("Network error while uploading the PDF. Please try again.");
    } finally {
      setIsExtracting(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      void processFile(file);
    }
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    if (disabled || isExtracting) return;
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processFile(file);
    }
  }

  function handleClear() {
    setPageCount(null);
    setError(null);
    onClear();
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled && !isExtracting) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !disabled && !isExtracting && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled && !isExtracting) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
          isDragging
            ? "border-blue-500 bg-blue-50/70"
            : "border-slate-200 bg-slate-50/60 hover:border-blue-300 hover:bg-blue-50/30"
        } ${disabled || isExtracting ? "cursor-not-allowed opacity-60" : ""}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          disabled={disabled || isExtracting}
          className="hidden"
          aria-label="Upload academic PDF"
        />

        {isExtracting ? (
          <>
            <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
            <p className="mt-3 text-sm font-semibold text-slate-800">
              Extracting readable text from PDF...
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Validating document and reading pages
            </p>
          </>
        ) : (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100/80 text-blue-600">
              <UploadCloud className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-800">
              Click to upload or drag and drop your academic PDF
            </p>
            <p className="mt-1 text-xs text-slate-500">
              PDF only • Maximum file size: 10 MB • Text-based PDFs supported
            </p>
          </>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800 sm:text-sm"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {extractedText && (
        <div className="space-y-2 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <FileText className="h-4 w-4 text-emerald-700" />
              <span>{fileName || "Uploaded PDF"}</span>
              {pageCount !== null && (
                <span className="rounded-full bg-white px-2 py-0.5 text-[11px] text-emerald-700 ring-1 ring-emerald-200">
                  {pageCount} {pageCount === 1 ? "page" : "pages"}
                </span>
              )}
              <span className="rounded-full bg-white px-2 py-0.5 text-[11px] text-emerald-700 ring-1 ring-emerald-200">
                {extractedText.length.toLocaleString()} chars
              </span>
            </div>
            <button
              type="button"
              onClick={handleClear}
              disabled={disabled}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-red-50 hover:text-red-700"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Remove PDF</span>
            </button>
          </div>

          <textarea
            rows={8}
            value={extractedText}
            disabled={disabled}
            onChange={(e) => onTextChange(e.target.value)}
            aria-label="Extracted PDF content preview"
            className="w-full resize-y rounded-xl border border-emerald-200 bg-white p-3 text-xs leading-relaxed text-slate-800 focus:border-blue-500 focus:outline-none sm:text-sm"
          />
        </div>
      )}
    </div>
  );
}
