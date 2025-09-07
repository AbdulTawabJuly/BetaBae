// Model availability service for OpenAI API
// Caches available models and provides real-time availability checking
// Ensures only supported models are exposed to clients

import { openai } from "./client"
import { ANALYSIS_MODELS, AnalysisModel } from "./client"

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
  available: AnalysisModel[]
  unavailable: AnalysisModel[]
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

  public async getAvailableModels(): Promise<AnalysisModel[]> {
    await this.ensureModelsChecked()
    return Array.from(this.availableModels) as AnalysisModel[]
  }

  public async isModelAvailable(model: AnalysisModel): Promise<boolean> {
    await this.ensureModelsChecked()

    // If cache is still empty after check, assume model is available as fallback
    if (this.availableModels.size === 0) {
      console.warn(
        "⚠️ Model cache is empty, assuming model is available as fallback"
      )
      return true
    }

    return this.availableModels.has(ANALYSIS_MODELS[model])
  }

  public async getAvailabilityStatus(): Promise<ModelAvailabilityStatus> {
    await this.ensureModelsChecked()

    const allModels = Object.keys(ANALYSIS_MODELS) as AnalysisModel[]
    const available: AnalysisModel[] = []
    const unavailable: AnalysisModel[] = []

    // Check analysis models
    for (const model of allModels) {
      if (this.availableModels.has(ANALYSIS_MODELS[model])) {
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

      this.lastCheck = new Date()

      console.log(
        `✅ Model availability check completed. Available: ${
          this.availableModels.size
        }/${Object.keys(ANALYSIS_MODELS).length} models`
      )
      console.log("📋 Available models:", Array.from(this.availableModels))
    } catch (error) {
      console.error("❌ Failed to check model availability:", error)

      // If we can't check, assume all models are available as fallback
      // This prevents the service from being completely broken
      for (const modelId of Object.values(ANALYSIS_MODELS)) {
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
    return {
      lastCheck: this.lastCheck,
      isStale: this.isCacheStale(),
      cacheDurationMs: this.CACHE_DURATION_MS,
      availableCount: this.availableModels.size,
      totalCount: Object.keys(ANALYSIS_MODELS).length,
    }
  }
}

// Export singleton instance
export const modelAvailabilityService = ModelAvailabilityService.getInstance()

// Initialize model availability on module load (non-blocking)
modelAvailabilityService.refreshModels().catch((error) => {
  console.error("Failed to initialize model availability:", error)
})
