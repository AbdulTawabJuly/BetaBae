// Models information endpoint for analysis API
// Provides details about available OpenAI models and their configurations
// Helps clients understand model capabilities and pricing

import { NextResponse } from "next/server"
import { ANALYSIS_MODELS, ANALYSIS_CONFIGS, COST_ESTIMATES } from "@/lib/openai"
import { getModelDisplayName } from "@/lib/openai/utils"

export async function GET() {
  try {
    const models = Object.entries(ANALYSIS_MODELS).map(([key, modelId]) => {
      const config = ANALYSIS_CONFIGS[key as keyof typeof ANALYSIS_CONFIGS]
      const costs = COST_ESTIMATES[modelId]
      
      return {
        key,
        modelId,
        displayName: getModelDisplayName(key as keyof typeof ANALYSIS_MODELS),
        configuration: {
          maxTokens: config.maxTokens,
          temperature: config.temperature,
          topP: config.topP,
          frequencyPenalty: config.frequencyPenalty,
          presencePenalty: config.presencePenalty,
        },
        pricing: {
          inputCostPer1K: costs ? `$${costs.input.toFixed(4)}` : "Unknown",
          outputCostPer1K: costs ? `$${costs.output.toFixed(4)}` : "Unknown",
          inputCostUSD: costs?.input || 0,
          outputCostUSD: costs?.output || 0,
        },
        capabilities: {
          reasoning: key.includes("GPT_5") || key.includes("GPT_4") ? "High" : "Medium",
          speed: key.includes("MINI") || key.includes("3_5") ? "Fast" : "Standard",
          cost: key.includes("3_5") || key.includes("MINI") ? "Low" : "Standard",
        },
      }
    })

    return NextResponse.json(
      {
        success: true,
        models,
        defaultModel: "GPT_4O",
        totalModels: models.length,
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
