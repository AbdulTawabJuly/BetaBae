// Main exports for OpenAI integration module
// Provides centralized access to all OpenAI functionality
// Exports client, services, utilities, and types for analysis features

export {
  openai,
  ANALYSIS_MODELS,
  DIAGRAM_MODELS,
  DEFAULT_ANALYSIS_MODEL,
  DEFAULT_DIAGRAM_MODEL,
} from "./client"
export type { AnalysisModel, DiagramModel } from "./client"

// Model availability
export { modelAvailabilityService } from "./model-availability"

export {
  ANALYSIS_CONFIGS,
  DIAGRAM_CONFIGS,
  getAnalysisConfig,
  getDiagramConfig,
  RATE_LIMIT_CONFIG,
  COST_ESTIMATES,
} from "./config"
export type { DiagramConfig } from "./config"

// Services
export { AnalysisService, analysisService } from "./analysis-service"
export { DiagramService, diagramService } from "./diagram-service"
export type {
  DiagramGenerationRequest,
  DiagramResponse,
  SystemArchitectureDiagram,
  SystemArchitectureComponent,
  DataFlow,
} from "./diagram-service"

// Prompts
export {
  ANALYSIS_SYSTEM_PROMPT,
  DIAGRAM_SYSTEM_PROMPT,
  createAnalysisPrompt,
  createAnalysisUserPrompt,
  createDiagramPrompt,
  createDiagramUserPrompt,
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
