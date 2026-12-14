import { NextResponse } from "next/server";
import { OpenRouterConfigError, getOpenRouterConfig } from "@/lib/ibm/config";
import {
  GraniteApiError,
  callGraniteChat,
  callGraniteChatWithUsage,
} from "@/lib/ibm/granite";
import {
  buildChunkSummaryMessages,
  buildSimplificationMessages,
  extractJsonString,
} from "@/lib/ibm/prompts";
import {
  simplifyRequestSchema,
  simplifiedLearningContentSchema,
} from "@/lib/schemas/learning";
import { chunkAcademicText } from "@/lib/utils/chunker";

const MAX_CHUNKS_TO_PROCESS = 6;

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsedRequest = simplifyRequestSchema.safeParse(body);
    if (!parsedRequest.success) {
      const firstIssue = parsedRequest.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Invalid input parameters." },
        { status: 400 }
      );
    }

    const { topicTitle, content, learningLevel } = parsedRequest.data;
    const config = getOpenRouterConfig();

    const chunks = chunkAcademicText(content).slice(0, MAX_CHUNKS_TO_PROCESS);
    let preparedContent = content;
    const wasChunked = chunks.length > 1;

    if (wasChunked) {
      const summaries: string[] = [];
      for (let i = 0; i < chunks.length; i++) {
        const chunkSummary = await callGraniteChat({
          messages: buildChunkSummaryMessages(
            topicTitle,
            chunks[i],
            i,
            chunks.length
          ),
          temperature: 0.2,
          maxOutputTokens: 700,
        });
        summaries.push(chunkSummary);
      }
      preparedContent = summaries.join("\n\n");
    }

    const messages = buildSimplificationMessages(
      topicTitle,
      preparedContent,
      learningLevel
    );

    let graniteResult = await callGraniteChatWithUsage({
      messages,
      temperature: 0.3,
      maxOutputTokens: 4200,
      responseFormat: { type: "json_object" },
    });

    const tryParseAndValidate = (rawContent: string) => {
      const jsonText = extractJsonString(rawContent);
      try {
        const parsedJson = JSON.parse(jsonText);
        const validated = simplifiedLearningContentSchema.safeParse(parsedJson);
        return validated.success ? validated.data : null;
      } catch {
        return null;
      }
    };

    let validData = tryParseAndValidate(graniteResult.content);

    if (!validData) {
      graniteResult = await callGraniteChatWithUsage({
        messages: [
          ...messages,
          {
            role: "user",
            content:
              "Your previous response was not valid JSON or missed required fields. Return ONLY valid, complete JSON matching the exact schema, with all newlines inside strings escaped as \\n.",
          },
        ],
        temperature: 0.15,
        maxOutputTokens: 4200,
        responseFormat: { type: "json_object" },
      });
      validData = tryParseAndValidate(graniteResult.content);
    }

    if (!validData) {
      return NextResponse.json(
        {
          error:
            "IBM Granite returned a response that could not be parsed into the learning structure. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      result: validData,
      modelId: graniteResult.model || config.modelId,
      chunked: wasChunked,
      usage: graniteResult.usage,
    });
  } catch (error) {
    if (error instanceof OpenRouterConfigError) {
      return NextResponse.json(
        { error: error.message, missingVars: error.missingVars },
        { status: 503 }
      );
    }
    if (error instanceof GraniteApiError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode }
      );
    }

    return NextResponse.json(
      { error: "An unexpected server error occurred while simplifying content." },
      { status: 500 }
    );
  }
}
