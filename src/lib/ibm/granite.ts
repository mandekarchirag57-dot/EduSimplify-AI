import { getOpenRouterConfig } from "./config";

const GRANITE_TIMEOUT_MS = 55_000;

export interface GraniteChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface GraniteChatOptions {
  messages: GraniteChatMessage[];
  temperature?: number;
  maxOutputTokens?: number;
  responseFormat?: { type: "json_object" | "text" };
}

export interface GraniteUsage {
  prompt_tokens?: number;
  completion_tokens?: number;
  total_tokens?: number;
}

export interface GraniteChatResult {
  content: string;
  model: string;
  usage?: GraniteUsage;
}

export class GraniteApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "GraniteApiError";
    this.statusCode = statusCode;
  }
}

interface OpenRouterChatResponse {
  model?: string;
  choices?: Array<{
    message?: {
      role?: string;
      content?: string | null;
    };
  }>;
  usage?: GraniteUsage;
  error?: {
    message?: string;
    code?: number | string;
  };
}

export async function callGraniteChatWithUsage(
  options: GraniteChatOptions
): Promise<GraniteChatResult> {
  const config = getOpenRouterConfig();
  const endpoint = `${config.baseUrl}/chat/completions`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), GRANITE_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Title": "EduSimplify AI",
      },
      body: JSON.stringify({
        model: config.modelId,
        messages: options.messages,
        temperature: options.temperature ?? 0.3,
        max_tokens: options.maxOutputTokens ?? 3000,
        reasoning: { enabled: false },
        ...(options.responseFormat
          ? { response_format: options.responseFormat }
          : {}),
      }),
      signal: controller.signal,
    });

    if (response.status === 401 || response.status === 403) {
      throw new GraniteApiError(
        "OpenRouter rejected the API key. Please verify OPENROUTER_API_KEY in .env.local.",
        401
      );
    }

    if (response.status === 429) {
      throw new GraniteApiError(
        "OpenRouter rate limit reached. Please wait a moment and try again.",
        429
      );
    }

    const payload = (await response
      .json()
      .catch(() => ({}))) as OpenRouterChatResponse;

    if (!response.ok) {
      const apiMessage =
        payload.error?.message ||
        `OpenRouter returned HTTP ${response.status}.`;
      throw new GraniteApiError(
        apiMessage,
        response.status >= 400 ? response.status : 502
      );
    }

    const content = payload.choices?.[0]?.message?.content?.trim();
    if (!content) {
      throw new GraniteApiError(
        "IBM Granite returned an empty response via OpenRouter. Please try again.",
        502
      );
    }

    return {
      content,
      model: payload.model || config.modelId,
      usage: payload.usage,
    };
  } catch (error) {
    if (error instanceof GraniteApiError) {
      throw error;
    }
    if (error instanceof Error && error.name === "AbortError") {
      throw new GraniteApiError(
        "OpenRouter request timed out. Try shortening the input or retrying.",
        504
      );
    }
    throw new GraniteApiError(
      "Failed to communicate with OpenRouter IBM Granite API.",
      502
    );
  } finally {
    clearTimeout(timeout);
  }
}

export async function callGraniteChat(
  options: GraniteChatOptions
): Promise<string> {
  const result = await callGraniteChatWithUsage(options);
  return result.content;
}
