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
  // GPT-5 model (latest and best)
  GPT_5: "gpt-5",
} as const

export const DIAGRAM_MODELS = {
  GPT_5: "gpt-5",
} as const

export type AnalysisModel = keyof typeof ANALYSIS_MODELS
export type DiagramModel = keyof typeof DIAGRAM_MODELS

// Default model for analysis (GPT-5 for best reasoning capabilities)
export const DEFAULT_ANALYSIS_MODEL = ANALYSIS_MODELS.GPT_5
export const DEFAULT_DIAGRAM_MODEL = DIAGRAM_MODELS.GPT_5