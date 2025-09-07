// Configuration settings for OpenAI models and analysis parameters
// Defines model-specific settings, rate limits, and cost estimates
// Provides centralized configuration management for all analysis operations

import { AnalysisConfig } from "@/types/analysis"
import { ANALYSIS_MODELS, AnalysisModel } from "./client"

export const ANALYSIS_CONFIGS: Record<AnalysisModel, AnalysisConfig> = {
  GPT_5: {
    model: ANALYSIS_MODELS.GPT_5,
    maxTokens: 8000,
    temperature: 0.3,
    topP: 0.9,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
  },
}

export const getAnalysisConfig = (
  model: AnalysisModel = "GPT_5"
): AnalysisConfig => {
  return ANALYSIS_CONFIGS[model]
}

// Rate limiting and retry configuration
export const RATE_LIMIT_CONFIG = {
  maxRequestsPerMinute: 10,
  maxRequestsPerHour: 100,
  retryAttempts: 3,
  retryDelayMs: 1000,
  timeoutMs: 30000,
}

// Cost estimation (approximate per 1K tokens)
export const COST_ESTIMATES = {
  [ANALYSIS_MODELS.GPT_5]: {
    input: 0.007, // $0.007 per 1K input tokens
    output: 0.021, // $0.021 per 1K output tokens
  },
}
