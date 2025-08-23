// OpenAI client configuration and model definitions
// Sets up the OpenAI SDK client with API key validation
// Defines available models and default model for analysis

import OpenAI from "openai"

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY is not defined in environment variables")
}

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Available models for analysis
export const ANALYSIS_MODELS = {
  // GPT-5 models (latest)
  GPT_5: "gpt-5",
  GPT_5_MINI: "gpt-5-mini",
  GPT_5_NANO: "gpt-5-nano",

  // GPT-4 models
  GPT_4O: "gpt-4o",
  GPT_4O_MINI: "gpt-4o-mini",
  GPT_4_TURBO: "gpt-4-turbo-preview",
  GPT_3_5_TURBO: "gpt-3.5-turbo",
} as const

export type AnalysisModel = keyof typeof ANALYSIS_MODELS

// Default model for analysis (GPT-4o for best reasoning capabilities)
export const DEFAULT_ANALYSIS_MODEL = ANALYSIS_MODELS.GPT_4O
