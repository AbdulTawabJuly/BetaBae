// Cost estimation endpoint for analysis requests
// Calculates estimated token usage and cost before generating analysis
// Helps users understand pricing before making requests

import { NextRequest, NextResponse } from "next/server"
import { analysisRequestSchema } from "@/lib/validations/analysis"
import { estimateTokenCount, calculateCost, formatCost } from "@/lib/openai/utils"
import { ANALYSIS_MODELS, DEFAULT_ANALYSIS_MODEL } from "@/lib/openai"

export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json()
    const validationResult = analysisRequestSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request data",
          details: validationResult.error.errors,
        },
        { status: 400 }
      )
    }

    const { projectName, projectDescription, model, additionalContext } =
      validationResult.data

    // Estimate token usage
    const promptText = `Project Name: ${projectName}\nProject Description: ${projectDescription}${
      additionalContext ? `\nAdditional Context: ${additionalContext}` : ""
    }`

    const estimatedInputTokens = estimateTokenCount(promptText)
    const estimatedOutputTokens = 1500 // Rough estimate for analysis response
    const totalEstimatedTokens = estimatedInputTokens + estimatedOutputTokens

    // Calculate cost for different models
    const modelKey = (model || DEFAULT_ANALYSIS_MODEL) as keyof typeof ANALYSIS_MODELS
    const selectedModel = ANALYSIS_MODELS[modelKey]
    
    const estimatedCost = calculateCost(
      modelKey,
      estimatedInputTokens,
      estimatedOutputTokens
    )

    // Get cost estimates for all available models
    const allModelEstimates = Object.entries(ANALYSIS_MODELS).map(([key, value]) => {
      const cost = calculateCost(key as keyof typeof ANALYSIS_MODELS, estimatedInputTokens, estimatedOutputTokens)
      return {
        model: key,
        modelId: value,
        estimatedCost: formatCost(cost),
        costInUSD: cost,
      }
    })

    return NextResponse.json(
      {
        success: true,
        estimation: {
          projectName,
          projectDescription,
          selectedModel: {
            key: modelKey,
            id: selectedModel,
          },
          tokenUsage: {
            estimatedInputTokens,
            estimatedOutputTokens,
            totalEstimatedTokens,
          },
          cost: {
            estimatedCost: formatCost(estimatedCost),
            costInUSD: estimatedCost,
          },
          allModels: allModelEstimates,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Cost estimation error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to estimate cost",
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: "Cost estimation endpoint",
      usage: "POST with project data to get cost estimates",
      example: {
        projectName: "My SaaS Project",
        projectDescription: "A tool that helps developers...",
        model: "GPT_4O", // optional
      },
    },
    { status: 200 }
  )
}
