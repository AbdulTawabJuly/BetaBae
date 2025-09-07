// Model availability service for OpenAI API
// Caches available models and provides real-time availability checking
// Ensures only supported models are exposed to clients

import { openai } from "./client"
import {
  ANALYSIS_MODELS,
  AnalysisModel,
  DIAGRAM_MODELS,
  DiagramModel,
} from "./client"

export interface AvailableModel {
  id: string
  object: string
  created: number
  owned_by: string
  permission: Array<{
    id: string
    object: string
    created: number
    allow_create_engine: boolean
    allow_sampling: boolean
    allow_logprobs: boolean
    allow_search_indices: boolean
    allow_view: boolean
    allow_fine_tuning: boolean
    organization: string
    group: string | null
    is_blocking: boolean
  }>
  root: string
  parent: string | null
}

export interface ModelAvailabilityStatus {
  available: (AnalysisModel | DiagramModel)[]
  unavailable: (AnalysisModel | DiagramModel)[]
  lastChecked: Date
  isStale: boolean
  error?: string
}

class ModelAvailabilityService {
  private static instance: ModelAvailabilityService
  private availableModels: Set<string> = new Set()
  private lastCheck: Date | null = null
  private readonly CACHE_DURATION_MS = 5 * 60 * 1000 // 5 minutes
  private isChecking = false
  private checkPromise: Promise<void> | null = null

  private constructor() {}

  public static getInstance(): ModelAvailabilityService {
    if (!ModelAvailabilityService.instance) {
      ModelAvailabilityService.instance = new ModelAvailabilityService()
    }
    return ModelAvailabilityService.instance
  }

  public async getAvailableModels(): Promise<(AnalysisModel | DiagramModel)[]> {
    await this.ensureModelsChecked()
    return Array.from(this.availableModels) as (AnalysisModel | DiagramModel)[]
  }

  public async isModelAvailable(
    model: AnalysisModel | DiagramModel
  ): Promise<boolean> {
    await this.ensureModelsChecked()

    // If cache is still empty after check, assume model is available as fallback
    if (this.availableModels.size === 0) {
      console.warn(
        "⚠️ Model cache is empty, assuming model is available as fallback"
      )
      return true
    }

    // Check if it's an analysis model or diagram model
    if (Object.keys(ANALYSIS_MODELS).includes(model as string)) {
      return this.availableModels.has(ANALYSIS_MODELS[model as AnalysisModel])
    } else if (Object.keys(DIAGRAM_MODELS).includes(model as string)) {
      return this.availableModels.has(DIAGRAM_MODELS[model as DiagramModel])
    }

    return false
  }

  public async getAvailabilityStatus(): Promise<ModelAvailabilityStatus> {
    await this.ensureModelsChecked()

    // Get all models (both analysis and diagram)
    const allAnalysisModels = Object.keys(ANALYSIS_MODELS) as AnalysisModel[]
    const allDiagramModels = Object.keys(DIAGRAM_MODELS) as DiagramModel[]
    const available: (AnalysisModel | DiagramModel)[] = []
    const unavailable: (AnalysisModel | DiagramModel)[] = []

    // Check analysis models
    for (const model of allAnalysisModels) {
      if (this.availableModels.has(ANALYSIS_MODELS[model])) {
        available.push(model)
      } else {
        unavailable.push(model)
      }
    }

    // Check diagram models
    for (const model of allDiagramModels) {
      // Skip if it's already checked as an analysis model (since they may use the same underlying model)
      if (allAnalysisModels.includes(model as any)) {
        continue
      }

      if (this.availableModels.has(DIAGRAM_MODELS[model])) {
        available.push(model)
      } else {
        unavailable.push(model)
      }
    }

    return {
      available,
      unavailable,
      lastChecked: this.lastCheck!,
      isStale: this.isCacheStale(),
    }
  }

  public async refreshModels(): Promise<void> {
    this.lastCheck = null
    this.availableModels.clear()
    await this.checkModels()
  }

  private async ensureModelsChecked(): Promise<void> {
    if (this.isCacheStale()) {
      await this.checkModels()
    }
  }

  private async checkModels(): Promise<void> {
    if (this.isChecking && this.checkPromise) {
      await this.checkPromise
      return
    }

    this.isChecking = true
    this.checkPromise = this.performModelCheck()

    try {
      await this.checkPromise
    } finally {
      this.isChecking = false
      this.checkPromise = null
    }
  }

  private async performModelCheck(): Promise<void> {
    try {
      console.log("🔄 Checking OpenAI model availability...")

      const response = await openai.models.list()
      const availableModelIds = new Set(response.data.map((model) => model.id))

      // Intersect with our supported models (both analysis and diagram)
      for (const [, modelId] of Object.entries(ANALYSIS_MODELS)) {
        if (availableModelIds.has(modelId)) {
          this.availableModels.add(modelId)
        }
      }

      for (const [, modelId] of Object.entries(DIAGRAM_MODELS)) {
        if (availableModelIds.has(modelId)) {
          this.availableModels.add(modelId)
        }
      }

      this.lastCheck = new Date()

      const totalModels = new Set([
        ...Object.values(ANALYSIS_MODELS),
        ...Object.values(DIAGRAM_MODELS),
      ]).size

      console.log(
        `✅ Model availability check completed. Available: ${this.availableModels.size}/${totalModels} models`
      )
      console.log("📋 Available models:", Array.from(this.availableModels))
    } catch (error) {
      console.error("❌ Failed to check model availability:", error)

      // If we can't check, assume all models are available as fallback
      // This prevents the service from being completely broken
      for (const modelId of Object.values(ANALYSIS_MODELS)) {
        this.availableModels.add(modelId)
      }

      for (const modelId of Object.values(DIAGRAM_MODELS)) {
        this.availableModels.add(modelId)
      }

      this.lastCheck = new Date()
    }
  }

  private isCacheStale(): boolean {
    if (!this.lastCheck) return true
    return Date.now() - this.lastCheck.getTime() > this.CACHE_DURATION_MS
  }

  public getCacheInfo(): {
    lastCheck: Date | null
    isStale: boolean
    cacheDurationMs: number
    availableCount: number
    totalCount: number
  } {
    // Count unique models across both analysis and diagram models
    const totalUniqueModels = new Set([
      ...Object.values(ANALYSIS_MODELS),
      ...Object.values(DIAGRAM_MODELS),
    ]).size

    return {
      lastCheck: this.lastCheck,
      isStale: this.isCacheStale(),
      cacheDurationMs: this.CACHE_DURATION_MS,
      availableCount: this.availableModels.size,
      totalCount: totalUniqueModels,
    }
  }
}

// Export singleton instance
export const modelAvailabilityService = ModelAvailabilityService.getInstance()

// Initialize model availability on module load (non-blocking)
modelAvailabilityService.refreshModels().catch((error) => {
  console.error("Failed to initialize model availability:", error)
})
