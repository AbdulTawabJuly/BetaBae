// Configuration settings for OpenAI models and analysis parameters
// Defines model-specific settings, rate limits, and cost estimates
// Provides centralized configuration management for all analysis operations

import { AnalysisConfig } from "@/types/analysis"
import { ANALYSIS_MODELS, AnalysisModel } from "./client"

export const ANALYSIS_CONFIGS: Record<AnalysisModel, AnalysisConfig> = {
  GPT_5: {
    model: ANALYSIS_MODELS.GPT_5,
    maxTokens: 4000,
    temperature: 0.3,
    topP: 0.9,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
  },
  GPT_5_MINI: {
    model: ANALYSIS_MODELS.GPT_5_MINI,
    maxTokens: 4000,
    temperature: 0.3,
    topP: 0.9,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
  },
  GPT_5_NANO: {
    model: ANALYSIS_MODELS.GPT_5_NANO,
    maxTokens: 4000,
    temperature: 0.3,
    topP: 0.9,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
  },
  GPT_4O: {
    model: ANALYSIS_MODELS.GPT_4O,
    maxTokens: 4000,
    temperature: 0.3,
    topP: 0.9,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
  },
  GPT_4O_MINI: {
    model: ANALYSIS_MODELS.GPT_4O_MINI,
    maxTokens: 4000,
    temperature: 0.3,
    topP: 0.9,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
  },
  GPT_4_TURBO: {
    model: ANALYSIS_MODELS.GPT_4_TURBO,
    maxTokens: 4000,
    temperature: 0.3,
    topP: 0.9,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
  },
  GPT_3_5_TURBO: {
    model: ANALYSIS_MODELS.GPT_3_5_TURBO,
    maxTokens: 4000,
    temperature: 0.3,
    topP: 0.9,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
  },
}

export const getAnalysisConfig = (
  model: AnalysisModel = "GPT_4O"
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
  [ANALYSIS_MODELS.GPT_5_MINI]: {
    input: 0.0003, // $0.0003 per 1K input tokens
    output: 0.0012, // $0.0012 per 1K output tokens
  },
  [ANALYSIS_MODELS.GPT_5_NANO]: {
    input: 0.0001, // $0.0001 per 1K input tokens
    output: 0.0004, // $0.0004 per 1K output tokens
  },
  [ANALYSIS_MODELS.GPT_4O]: {
    input: 0.005, // $0.005 per 1K input tokens
    output: 0.015, // $0.015 per 1K output tokens
  },
  [ANALYSIS_MODELS.GPT_4O_MINI]: {
    input: 0.00015, // $0.00015 per 1K input tokens
    output: 0.0006, // $0.0006 per 1K output tokens
  },
  [ANALYSIS_MODELS.GPT_4_TURBO]: {
    input: 0.01, // $0.01 per 1K input tokens
    output: 0.03, // $0.03 per 1K output tokens
  },
  [ANALYSIS_MODELS.GPT_3_5_TURBO]: {
    input: 0.0005, // $0.0005 per 1K input tokens
    output: 0.0015, // $0.0015 per 1K output tokens
  },
}
