// Main analysis service for generating project analysis reports using OpenAI
// Handles API calls, response parsing, validation, and error management
// Provides a singleton service pattern for consistent analysis generation

import { openai } from "./client"
import { createAnalysisPrompt } from "./prompts"
import { getAnalysisConfig } from "./config"
import {
  ProjectAnalysisRequest,
  AnalysisReport,
  AnalysisResponse,
} from "@/types/analysis"
import { AnalysisModel } from "./client"
import { modelAvailabilityService } from "./model-availability"

export class AnalysisService {
  private static instance: AnalysisService

  private constructor() {}

  public static getInstance(): AnalysisService {
    if (!AnalysisService.instance) {
      AnalysisService.instance = new AnalysisService()
    }
    return AnalysisService.instance
  }

  async generateAnalysis(
    request: ProjectAnalysisRequest,
    projectId: string
  ): Promise<AnalysisResponse> {
    const startTime = Date.now()

    try {
      const model: AnalysisModel = (request.model as AnalysisModel) || "GPT_4O"
      const config = getAnalysisConfig(model)

      // Check model availability
      const isModelAvailable = await modelAvailabilityService.isModelAvailable(model)
      if (!isModelAvailable) {
        return {
          success: false,
          error: `Model ${model} is not available in your OpenAI account`,
        }
      }

      const prompt = createAnalysisPrompt(
        request.projectName,
        request.projectDescription
      )

      // GPT-5 specific parameters
      const completion = await openai.chat.completions.create({
        model: config.model,
        messages: [
          { role: "system", content: prompt.system },
          { role: "user", content: prompt.user },
        ],
        max_completion_tokens: config.maxTokens,
        response_format: { type: "json_object" },
      })

      const content = completion.choices[0]?.message?.content
      if (!content) {
        throw new Error("No content received from OpenAI")
      }

      // Parse the JSON response
      const analysisData = JSON.parse(content)

      console.log("🔍 Raw OpenAI Response:")
      console.log(JSON.stringify(analysisData, null, 2))

      const processingTime = Date.now() - startTime

      const analysisReport: AnalysisReport = {
        id: `analysis_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        projectId,
        projectName: request.projectName,
        projectDescription: request.projectDescription,
        analysis: {
          scores: {
            uniqueness:
              analysisData.scores?.uniqueness || "5/10 - Average uniqueness",
            stickiness:
              analysisData.scores?.stickiness || "5/10 - Average stickiness",
            growthTrend:
              analysisData.scores?.growthTrend || "5/10 - Average growth trend",
            pricingPotential:
              analysisData.scores?.pricingPotential ||
              "5/10 - Average pricing potential",
            upsellPotential:
              analysisData.scores?.upsellPotential ||
              "5/10 - Average upsell potential",
            customerPurchasingPower:
              analysisData.scores?.customerPurchasingPower ||
              "5/10 - Average purchasing power",
          },
          improvements: analysisData.improvements || [],
          coreFeatures: analysisData.coreFeatures || [],
          recommendedTechStack: analysisData.recommendedTechStack || [],
          pricingModel: {
            basicPlan: {
              price: analysisData.pricingModel?.basicPlan?.price || "$29/month",
              features: analysisData.pricingModel?.basicPlan?.features || [],
            },
            proPlan: {
              price: analysisData.pricingModel?.proPlan?.price || "$99/month",
              features: analysisData.pricingModel?.proPlan?.features || [],
            },
            enterprisePlan: {
              price:
                analysisData.pricingModel?.enterprisePlan?.price ||
                "$299/month",
              features:
                analysisData.pricingModel?.enterprisePlan?.features || [],
            },
          },
        },
        metadata: {
          modelUsed: config.model,
          generatedAt: new Date(),
          processingTime,
          tokensUsed: completion.usage?.total_tokens || 0,
        },
        status: "completed",
      }

      const response = {
        success: true,
        data: analysisReport,
        usage: {
          promptTokens: completion.usage?.prompt_tokens || 0,
          completionTokens: completion.usage?.completion_tokens || 0,
          totalTokens: completion.usage?.total_tokens || 0,
        },
      }

      console.log("📈 Final Analysis Response:")
      console.log(JSON.stringify(response, null, 2))

      return response
    } catch (error) {
      console.error("Analysis generation failed:", error)

      return {
        success: false,
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      }
    }
  }

  async validateAnalysisRequest(
    request: ProjectAnalysisRequest
  ): Promise<{ valid: boolean; errors: string[] }> {
    const errors: string[] = []

    if (!request.projectName?.trim()) {
      errors.push("Project name is required")
    }

    if (!request.projectDescription?.trim()) {
      errors.push("Project description is required")
    }

    if (
      request.projectDescription &&
      request.projectDescription.length > 2000
    ) {
      errors.push("Project description is too long (max 2000 characters)")
    }

    if (request.additionalContext && request.additionalContext.length > 1000) {
      errors.push("Additional context is too long (max 1000 characters)")
    }

    return {
      valid: errors.length === 0,
      errors,
    }
  }

  estimateCost(model: AnalysisModel, estimatedTokens: number): number {
    const { COST_ESTIMATES } = require("./config")
    const costs = COST_ESTIMATES[model]

    if (!costs) {
      return 0
    }

    // Estimate 70% input tokens, 30% output tokens
    const inputTokens = Math.floor(estimatedTokens * 0.7)
    const outputTokens = Math.floor(estimatedTokens * 0.3)

    const inputCost = (inputTokens / 1000) * costs.input
    const outputCost = (outputTokens / 1000) * costs.output

    return inputCost + outputCost
  }
}

// Export singleton instance
export const analysisService = AnalysisService.getInstance()
