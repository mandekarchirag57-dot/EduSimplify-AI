import test from "node:test";
import assert from "node:assert/strict";
import {
  simplifyRequestSchema,
  simplifiedLearningContentSchema,
} from "../lib/schemas/learning.ts";
import { chunkAcademicText } from "../lib/utils/chunker.ts";
import { calculateQuizScore } from "../lib/utils/quiz.ts";
import { extractJsonString } from "../lib/ibm/prompts.ts";
import {
  extractTextFromPdfBuffer,
  MAX_PDF_SIZE_BYTES,
  PdfExtractionError,
} from "../lib/pdf/extract.ts";
import {
  DEFAULT_GRANITE_MODEL_ID,
  DEFAULT_OPENROUTER_BASE_URL,
  getOpenRouterConfig,
  OpenRouterConfigError,
} from "../lib/ibm/config.ts";

test("simplifyRequestSchema validates valid and invalid inputs", () => {
  const valid = simplifyRequestSchema.safeParse({
    topicTitle: "Quantum Computing",
    content:
      "Quantum computers use qubits that can exist in superposition states rather than purely binary bits.",
    learningLevel: "beginner",
    sourceType: "text",
  });
  assert.equal(valid.success, true);

  const tooShort = simplifyRequestSchema.safeParse({
    topicTitle: "AI",
    content: "Too short",
    learningLevel: "beginner",
  });
  assert.equal(tooShort.success, false);

  const invalidLevel = simplifyRequestSchema.safeParse({
    topicTitle: "AI",
    content: "A".repeat(50),
    learningLevel: "guru",
  });
  assert.equal(invalidLevel.success, false);
});

test("simplifiedLearningContentSchema enforces 5 quiz questions", () => {
  const makeQuestion = (id: number) => ({
    id,
    question: `Sample question number ${id}?`,
    options: ["Option A", "Option B", "Option C", "Option D"] as [
      string,
      string,
      string,
      string,
    ],
    correctIndex: 1,
    explanation: "Option B is correct based on the passage.",
  });

  const valid = simplifiedLearningContentSchema.safeParse({
    topicTitle: "Sample Topic",
    simplifiedExplanation:
      "This is a clear simplified explanation of the academic topic.",
    keyTakeaways: ["Point 1", "Point 2"],
    practicalExamples: [
      {
        title: "Example 1",
        scenario: "Daily life scenario",
        explanation: "How it connects to the concept.",
      },
      {
        title: "Example 2",
        scenario: "Lab scenario",
        explanation: "How it works in practice.",
      },
    ],
    glossary: [
      {
        term: "Term 1",
        simpleDefinition: "Simple def 1",
        explanation: "Explanation 1",
      },
      {
        term: "Term 2",
        simpleDefinition: "Simple def 2",
        explanation: "Explanation 2",
      },
      {
        term: "Term 3",
        simpleDefinition: "Simple def 3",
        explanation: "Explanation 3",
      },
    ],
    quiz: [1, 2, 3, 4, 5].map(makeQuestion),
  });
  assert.equal(valid.success, true);

  const onlyFourQuestions = simplifiedLearningContentSchema.safeParse({
    topicTitle: "Sample Topic",
    simplifiedExplanation:
      "This is a clear simplified explanation of the academic topic.",
    keyTakeaways: ["Point 1", "Point 2"],
    practicalExamples: [
      { title: "E1", scenario: "S1", explanation: "X1" },
      { title: "E2", scenario: "S2", explanation: "X2" },
    ],
    glossary: [
      { term: "T1", simpleDefinition: "D1", explanation: "E1" },
      { term: "T2", simpleDefinition: "D2", explanation: "E2" },
      { term: "T3", simpleDefinition: "D3", explanation: "E3" },
    ],
    quiz: [1, 2, 3, 4].map(makeQuestion),
  });
  assert.equal(onlyFourQuestions.success, false);
});

test("chunkAcademicText splits long text safely", () => {
  const short = "Short academic paragraph.";
  assert.deepEqual(chunkAcademicText(short, 100), [short]);

  const para1 = "First paragraph. ".repeat(10).trim();
  const para2 = "Second paragraph. ".repeat(10).trim();
  const chunks = chunkAcademicText(`${para1}\n\n${para2}`, 200);
  assert.equal(chunks.length, 2);
});

test("calculateQuizScore computes accurate scores", () => {
  const questions = [1, 2, 3, 4, 5].map((id) => ({
    id,
    question: `Q${id}`,
    options: ["A", "B", "C", "D"] as [string, string, string, string],
    correctIndex: 0,
    explanation: "A is right",
  }));

  const full = calculateQuizScore(questions, {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  });
  assert.deepEqual(full, { correct: 5, total: 5, percentage: 100 });

  const partial = calculateQuizScore(questions, {
    1: 0,
    2: 1,
    3: 0,
    4: 2,
    5: 0,
  });
  assert.deepEqual(partial, { correct: 3, total: 5, percentage: 60 });
});

test("extractJsonString strips markdown code fences", () => {
  const wrapped = '```json\n{"topicTitle": "Test"}\n```';
  assert.equal(extractJsonString(wrapped), '{"topicTitle": "Test"}');
});

test("extractTextFromPdfBuffer validates and extracts PDF text", async () => {
  const validPdf =
    "%PDF-1.4\n1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>endobj\n4 0 obj<< /Length 74 >>stream\nBT /F1 12 Tf 72 720 Td (EduSimplify AI Unit Test PDF Extraction Passed) Tj ET\nendstream\nendobj\n5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\nxref\n0 6\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n0000000241 00000 n \n0000000365 00000 n \ntrailer<< /Size 6 /Root 1 0 R >>\nstartxref\n435\n%%EOF";

  const extracted = await extractTextFromPdfBuffer(
    new TextEncoder().encode(validPdf),
    "test.pdf"
  );
  assert.match(extracted.text, /EduSimplify AI Unit Test PDF Extraction Passed/);
  assert.equal(extracted.pageCount, 1);

  await assert.rejects(
    () => extractTextFromPdfBuffer(new Uint8Array(0), "empty.pdf"),
    PdfExtractionError
  );

  await assert.rejects(
    () =>
      extractTextFromPdfBuffer(
        new TextEncoder().encode("not a pdf file"),
        "fake.pdf"
      ),
    PdfExtractionError
  );

  await assert.rejects(
    () =>
      extractTextFromPdfBuffer(
        new Uint8Array(MAX_PDF_SIZE_BYTES + 1),
        "huge.pdf"
      ),
    PdfExtractionError
  );
});

test("getOpenRouterConfig validates OPENROUTER_API_KEY and defaults", () => {
  const prevKey = process.env.OPENROUTER_API_KEY;
  const prevUrl = process.env.OPENROUTER_BASE_URL;
  const prevModel = process.env.IBM_GRANITE_MODEL_ID;

  try {
    delete process.env.OPENROUTER_API_KEY;
    delete process.env.OPENROUTER_BASE_URL;
    delete process.env.IBM_GRANITE_MODEL_ID;

    assert.throws(() => getOpenRouterConfig(), OpenRouterConfigError);

    process.env.OPENROUTER_API_KEY = "test-placeholder-value";
    const config = getOpenRouterConfig();
    assert.equal(config.baseUrl, DEFAULT_OPENROUTER_BASE_URL);
    assert.equal(config.modelId, DEFAULT_GRANITE_MODEL_ID);
  } finally {
    if (prevKey === undefined) delete process.env.OPENROUTER_API_KEY;
    else process.env.OPENROUTER_API_KEY = prevKey;
    if (prevUrl === undefined) delete process.env.OPENROUTER_BASE_URL;
    else process.env.OPENROUTER_BASE_URL = prevUrl;
    if (prevModel === undefined) delete process.env.IBM_GRANITE_MODEL_ID;
    else process.env.IBM_GRANITE_MODEL_ID = prevModel;
  }
});
