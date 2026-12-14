export const DEFAULT_OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
export const DEFAULT_GRANITE_MODEL_ID = "ibm-granite/granite-4.2-8b";

export interface OpenRouterConfig {
  apiKey: string;
  baseUrl: string;
  modelId: string;
}

export class OpenRouterConfigError extends Error {
  missingVars: string[];

  constructor(missingVars: string[]) {
    super(
      `OpenRouter is not configured. Missing environment variable(s): ${missingVars.join(
        ", "
      )}. Please add them to .env.local and restart the server.`
    );
    this.name = "OpenRouterConfigError";
    this.missingVars = missingVars;
  }
}

export function getOpenRouterConfig(): OpenRouterConfig {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim() ?? "";
  const rawBaseUrl =
    process.env.OPENROUTER_BASE_URL?.trim() || DEFAULT_OPENROUTER_BASE_URL;
  const modelId =
    process.env.IBM_GRANITE_MODEL_ID?.trim() || DEFAULT_GRANITE_MODEL_ID;

  const missing: string[] = [];
  if (!apiKey) missing.push("OPENROUTER_API_KEY");
  if (!rawBaseUrl) missing.push("OPENROUTER_BASE_URL");

  if (missing.length > 0) {
    throw new OpenRouterConfigError(missing);
  }

  return {
    apiKey,
    baseUrl: rawBaseUrl.replace(/\/+$/, ""),
    modelId,
  };
}
