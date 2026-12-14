import { NextResponse } from "next/server";
import {
  extractTextFromPdfBuffer,
  MAX_PDF_SIZE_BYTES,
  PdfExtractionError,
} from "@/lib/pdf/extract";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select a PDF file to upload." },
        { status: 400 }
      );
    }

    const isPdfMime =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdfMime) {
      return NextResponse.json(
        { error: "Only PDF files (.pdf) are supported." },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { error: "The uploaded PDF file is empty." },
        { status: 400 }
      );
    }

    if (file.size > MAX_PDF_SIZE_BYTES) {
      return NextResponse.json(
        { error: "PDF file exceeds the 10 MB maximum size limit." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    const result = await extractTextFromPdfBuffer(buffer, file.name);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof PdfExtractionError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode }
      );
    }

    return NextResponse.json(
      {
        error:
          "Failed to process the PDF file. Please ensure it is a valid, unencrypted PDF.",
      },
      { status: 500 }
    );
  }
}
