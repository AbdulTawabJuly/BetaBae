// Main exports for OpenAI integration module
// Provides centralized access to all OpenAI functionality
// Exports client, services, utilities, and types for analysis features

export { openai, ANALYSIS_MODELS, DEFAULT_ANALYSIS_MODEL } from "./client"
export type { AnalysisModel } from "./client"

// Model availability
export { modelAvailabilityService } from "./model-availability"

export {
  ANALYSIS_CONFIGS,
  getAnalysisConfig,
  RATE_LIMIT_CONFIG,
  COST_ESTIMATES,
} from "./config"

// Services
export { AnalysisService, analysisService } from "./analysis-service"

// Prompts
export {
  ANALYSIS_SYSTEM_PROMPT,
  createAnalysisPrompt,
  createAnalysisUserPrompt,
} from "./prompts"

// Utilities
export {
  RateLimiter,
  rateLimiters,
  parseOpenAIResponse,
  estimateTokenCount,
  calculateCost,
  formatCost,
  retryWithBackoff,
  sanitizeInput,
  validateModelAvailability,
} from "./utils"

// Types
export type {
  ProjectAnalysisRequest,
  AnalysisReport,
  AnalysisResponse,
  AnalysisPrompt,
  AnalysisConfig,
} from "@/types/analysis"
