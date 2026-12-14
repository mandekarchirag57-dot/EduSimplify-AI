import path from "path";
import { pathToFileURL } from "url";

export const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export class PdfExtractionError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = "PdfExtractionError";
    this.statusCode = statusCode;
  }
}

function hasPdfSignature(buffer: Uint8Array): boolean {
  if (buffer.byteLength < 5) return false;
  const header = String.fromCharCode(
    buffer[0],
    buffer[1],
    buffer[2],
    buffer[3],
    buffer[4]
  );
  return header === "%PDF-";
}

export async function extractTextFromPdfBuffer(
  buffer: Uint8Array,
  fileName: string
): Promise<{
  text: string;
  pageCount: number;
  characterCount: number;
  fileName: string;
  fileSizeBytes: number;
}> {
  if (buffer.byteLength === 0) {
    throw new PdfExtractionError("The uploaded PDF file is empty.", 400);
  }

  if (buffer.byteLength > MAX_PDF_SIZE_BYTES) {
    throw new PdfExtractionError(
      "PDF file exceeds the maximum allowed size of 10 MB.",
      400
    );
  }

  if (!hasPdfSignature(buffer)) {
    throw new PdfExtractionError(
      "Invalid PDF file. Please upload a valid PDF document.",
      400
    );
  }

  const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");

  const workerPath = path.join(
    process.cwd(),
    "node_modules",
    "pdfjs-dist",
    "legacy",
    "build",
    "pdf.worker.mjs"
  );
  pdfjsLib.GlobalWorkerOptions.workerSrc = pathToFileURL(workerPath).href;

  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
    useWorkerFetch: false,
    useSystemFonts: true,
    verbosity: 0,
  });

  let pdfDocument;
  try {
    pdfDocument = await loadingTask.promise;
  } catch {
    throw new PdfExtractionError(
      "Unable to parse this PDF. It may be corrupted or password-protected.",
      422
    );
  }

  const pageCount = pdfDocument.numPages;
  if (pageCount === 0) {
    throw new PdfExtractionError("The PDF document has no pages.", 422);
  }

  const pageTexts: string[] = [];

  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber++) {
    const page = await pdfDocument.getPage(pageNumber);
    const textContent = await page.getTextContent();
    const strings = textContent.items
      .map((item) => ("str" in item ? item.str : ""))
      .filter(Boolean);

    const pageText = strings.join(" ").replace(/\s+/g, " ").trim();
    if (pageText) {
      pageTexts.push(pageText);
    }
  }

  const combinedText = pageTexts.join("\n\n").trim();

  if (combinedText.length < 30 || !/[a-zA-Z0-9]{3,}/.test(combinedText)) {
    throw new PdfExtractionError(
      "This PDF appears to be scanned (image-only) or contains no readable text. Please paste the text manually or upload a text-based PDF.",
      422
    );
  }

  return {
    text: combinedText,
    pageCount,
    characterCount: combinedText.length,
    fileName,
    fileSizeBytes: buffer.byteLength,
  };
}
