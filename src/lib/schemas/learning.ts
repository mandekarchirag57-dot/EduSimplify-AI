import { z } from "zod";

export const learningLevelSchema = z.enum(["beginner", "intermediate", "expert"]);

export const inputSourceTypeSchema = z.enum(["text", "pdf"]);

export const simplifyRequestSchema = z.object({
  topicTitle: z
    .string()
    .trim()
    .min(2, "Please provide a topic title (at least 2 characters).")
    .max(200, "Topic title must be under 200 characters."),
  content: z
    .string()
    .trim()
    .min(30, "Please provide at least 30 characters of academic content to simplify.")
    .max(100000, "Content exceeds the maximum allowed length of 100,000 characters."),
  learningLevel: learningLevelSchema,
  sourceType: inputSourceTypeSchema.default("text"),
  fileName: z.string().max(255).optional(),
});

export const practicalExampleSchema = z.object({
  title: z.string().min(1),
  scenario: z.string().min(1),
  explanation: z.string().min(1),
});

export const glossaryItemSchema = z.object({
  term: z.string().min(1),
  simpleDefinition: z.string().min(1),
  explanation: z.string().min(1),
  example: z.string().optional(),
});

export const quizQuestionSchema = z.object({
  id: z.number().int().min(1).max(5),
  question: z.string().min(5),
  options: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1), z.string().min(1)]),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string().min(5),
});

export const simplifiedLearningContentSchema = z.object({
  topicTitle: z.string().min(1),
  simplifiedExplanation: z.string().min(20),
  keyTakeaways: z.array(z.string().min(1)).min(2).max(8),
  practicalExamples: z.array(practicalExampleSchema).min(2).max(6),
  glossary: z.array(glossaryItemSchema).min(3).max(12),
  quiz: z.array(quizQuestionSchema).length(5),
});

export type SimplifyRequestInput = z.infer<typeof simplifyRequestSchema>;
export type SimplifiedLearningOutput = z.infer<typeof simplifiedLearningContentSchema>;
