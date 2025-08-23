// Models information endpoint for analysis API
// Provides details about available OpenAI models and their configurations
// Helps clients understand model capabilities and pricing

import { NextResponse } from "next/server"
import { ANALYSIS_MODELS, ANALYSIS_CONFIGS, COST_ESTIMATES } from "@/lib/openai"
import { modelAvailabilityService } from "@/lib/openai/model-availability"

export async function GET() {
  try {
    // Get available models from the service
    const availableModels = await modelAvailabilityService.getAvailableModels()
    const availabilityStatus = await modelAvailabilityService.getAvailabilityStatus()
    
    const models = Object.entries(ANALYSIS_MODELS).map(([key, modelId]) => {
      const config = ANALYSIS_CONFIGS[key as keyof typeof ANALYSIS_CONFIGS]
      const costs = COST_ESTIMATES[modelId]
      const isAvailable = availableModels.includes(key as keyof typeof ANALYSIS_MODELS)
      
      return {
        key,
        modelId,
        displayName: "GPT-5",
        isAvailable,
        configuration: {
          maxTokens: config.maxTokens,
          temperature: config.temperature,
          topP: config.topP,
          frequencyPenalty: config.frequencyPenalty,
          presencePenalty: config.presencePenalty,
        },
        supportedParameters: ["max_completion_tokens", "response_format"],
        pricing: {
          inputCostPer1K: costs ? `$${costs.input.toFixed(4)}` : "Unknown",
          outputCostPer1K: costs ? `$${costs.output.toFixed(4)}` : "Unknown",
          inputCostUSD: costs?.input || 0,
          outputCostUSD: costs?.output || 0,
        },
        capabilities: {
          reasoning: "Highest",
          speed: "Standard",
          cost: "Premium",
        },
      }
    })

    return NextResponse.json(
      {
        success: true,
        models,
        defaultModel: "GPT_5",
        totalModels: models.length,
        availableModels: availabilityStatus.available.length,
        unavailableModels: availabilityStatus.unavailable.length,
        lastChecked: availabilityStatus.lastChecked.toISOString(),
        cacheStale: availabilityStatus.isStale,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Models API error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch models information",
      },
      { status: 500 }
    )
  }
}
