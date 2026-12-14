import type { GraniteChatMessage } from "./granite";
import type { LearningLevel } from "@/types/learning";

const LEVEL_GUIDELINES: Record<LearningLevel, string> = {
  beginner: [
    "Target Audience: BEGINNER student with no prior background.",
    "- Use simple, everyday English and short, clear sentences.",
    "- Explain every concept from the basics.",
    "- Avoid unexplained jargon; if a technical term is needed, explain it immediately in plain words.",
    "- Use relatable, everyday analogies and examples.",
  ].join("\n"),
  intermediate: [
    "Target Audience: INTERMEDIATE student with foundational knowledge.",
    "- Provide balanced, structured explanations that connect theory to practice.",
    "- Include key technical terminology paired with clear, concise definitions.",
    "- Use practical, realistic examples.",
    "- Preserve all important academic details and relationships.",
  ].join("\n"),
  expert: [
    "Target Audience: EXPERT / advanced learner seeking technical rigor.",
    "- Provide detailed technical explanations using accurate domain terminology.",
    "- Explore deeper mechanisms, edge cases, mathematical or structural relationships.",
    "- Preserve full technical accuracy and nuance from the source.",
    "- Use advanced, domain-appropriate practical examples.",
  ].join("\n"),
};

export function buildChunkSummaryMessages(
  topicTitle: string,
  chunkText: string,
  chunkIndex: number,
  totalChunks: number
): GraniteChatMessage[] {
  return [
    {
      role: "system",
      content:
        "You are an accurate academic content distiller. Summarize the provided excerpt faithfully without adding external or fabricated facts. Preserve all key concepts, definitions, mechanisms, and technical terms.",
    },
    {
      role: "user",
      content: `Topic: ${topicTitle}\nExcerpt ${chunkIndex + 1} of ${totalChunks}:\n\n${chunkText}\n\nProvide a concise, faithful summary preserving every core concept and technical term.`,
    },
  ];
}

export function buildSimplificationMessages(
  topicTitle: string,
  sourceContent: string,
  level: LearningLevel
): GraniteChatMessage[] {
  const systemPrompt = `You are EduSimplify AI, an educational content simplification assistant powered by IBM Granite.

CORE RULES:
1. Preserve the original meaning of the source material.
2. NEVER fabricate facts, statistics, or claims not supported by the source.
3. Adapt your explanation strictly to the selected learning level:
${LEVEL_GUIDELINES[level]}

4. Output ONLY valid JSON (no markdown commentary before or after). Escape all newlines inside JSON string values as \\n and escape double quotes inside strings as \\\". Match this exact schema:
{
  "topicTitle": "string",
  "simplifiedExplanation": "string (clear multi-paragraph explanation adapted to the selected level)",
  "keyTakeaways": ["string", "string", "string"],
  "practicalExamples": [
    {
      "title": "string",
      "scenario": "string",
      "explanation": "string"
    }
  ],
  "glossary": [
    {
      "term": "string",
      "simpleDefinition": "string",
      "explanation": "string",
      "example": "string (optional)"
    }
  ],
  "quiz": [
    {
      "id": 1,
      "question": "string",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "string"
    }
  ]
}

REQUIREMENTS FOR ARRAYS:
- "keyTakeaways": 3 to 5 concise bullet points.
- "practicalExamples": 2 to 4 relevant real-world examples grounded in the source material.
- "glossary": 4 to 8 important technical terms from the source material.
- "quiz": EXACTLY 5 multiple-choice questions (id 1 through 5), each with EXACTLY 4 options, 1 valid "correctIndex" (0, 1, 2, or 3), and a clear "explanation" for why the answer is correct.`;

  const userPrompt = `Topic Title: ${topicTitle}
Selected Learning Level: ${level.toUpperCase()}

Source Academic Content:
"""
${sourceContent}
"""

Generate the complete JSON learning package now.`;

  return [
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt },
  ];
}

export function extractJsonString(raw: string): string {
  const trimmed = raw.trim();
  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fencedMatch && fencedMatch[1]) {
    return fencedMatch[1].trim();
  }

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  return trimmed;
}
