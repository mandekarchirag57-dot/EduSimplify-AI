export type LearningLevel = "beginner" | "intermediate" | "expert";

export type InputSourceType = "text" | "pdf";

export interface PracticalExample {
  title: string;
  scenario: string;
  explanation: string;
}

export interface GlossaryItem {
  term: string;
  simpleDefinition: string;
  explanation: string;
  example?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface SimplifiedLearningContent {
  topicTitle: string;
  simplifiedExplanation: string;
  keyTakeaways: string[];
  practicalExamples: PracticalExample[];
  glossary: GlossaryItem[];
  quiz: QuizQuestion[];
}

export interface LearningSession {
  id: string;
  createdAt: string;
  topicTitle: string;
  sourceType: InputSourceType;
  fileName?: string;
  originalText: string;
  learningLevel: LearningLevel;
  result: SimplifiedLearningContent;
  quizScore?: {
    correct: number;
    total: number;
    submittedAt: string;
  };
}

export interface PdfExtractionResult {
  text: string;
  pageCount: number;
  characterCount: number;
  fileName: string;
  fileSizeBytes: number;
}
