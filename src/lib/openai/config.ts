// Configuration settings for OpenAI models and analysis parameters
// Defines model-specific settings, rate limits, and cost estimates
// Provides centralized configuration management for all analysis operations

import { AnalysisConfig } from "@/types/analysis"
import { ANALYSIS_MODELS, AnalysisModel, DIAGRAM_MODELS, DiagramModel } from "./client"

// Define diagram config interface
export interface DiagramConfig {
  model: string
  maxTokens: number
  temperature: number
  topP: number
  frequencyPenalty: number
  presencePenalty: number
}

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

// Diagram configuration for different models
export const DIAGRAM_CONFIGS: Record<DiagramModel, DiagramConfig> = {
  GPT_5: {
    model: DIAGRAM_MODELS.GPT_5,
    maxTokens: 8000, // Allow more headroom for GPT-5 output
    temperature: 0.2, // Lower temperature for more deterministic diagram generation
    topP: 0.9,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
  },
}

export const getDiagramConfig = (
  model: DiagramModel = "GPT_5"
): DiagramConfig => {
  return DIAGRAM_CONFIGS[model]
}

// Cost estimation (approximate per 1K tokens)
export const COST_ESTIMATES = {
  // Since both ANALYSIS_MODELS.GPT_5 and DIAGRAM_MODELS.GPT_5 are the same string "gpt-5",
  // we need to avoid duplicate keys in the object
  "gpt-5": {
    input: 0.007, // $0.007 per 1K input tokens
    output: 0.021, // $0.021 per 1K output tokens
  },
  "gpt-4o": {
    input: 0.005, // $0.005 per 1K input tokens
    output: 0.015, // $0.015 per 1K output tokens
  }
}
