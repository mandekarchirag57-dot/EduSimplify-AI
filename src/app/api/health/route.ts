import { NextResponse, connection } from "next/server";
import {
  DEFAULT_GRANITE_MODEL_ID,
  DEFAULT_OPENROUTER_BASE_URL,
} from "@/lib/ibm/config";

export async function GET() {
  await connection();
  const apiKey = process.env.OPENROUTER_API_KEY?.trim() ?? "";
  const baseUrl =
    process.env.OPENROUTER_BASE_URL?.trim() || DEFAULT_OPENROUTER_BASE_URL;
  const modelId =
    process.env.IBM_GRANITE_MODEL_ID?.trim() || DEFAULT_GRANITE_MODEL_ID;

  const missingVars: string[] = [];
  if (!apiKey) missingVars.push("OPENROUTER_API_KEY");

  return NextResponse.json({
    configured: missingVars.length === 0,
    missingVars,
    provider: "OpenRouter",
    modelId,
    baseUrl,
  });
}
