// Main analysis service for generating project analysis reports using OpenAI
// Handles API calls, response parsing, validation, and error management
// Provides a singleton service pattern for consistent analysis generation

import { openai } from "./client"
import { createAnalysisPrompt } from "./prompts"
import { getAnalysisConfig, COST_ESTIMATES } from "./config"
import {
  ProjectAnalysisRequest,
  AnalysisReport,
  AnalysisResponse,
} from "@/types/analysis"
import { AnalysisModel, ANALYSIS_MODELS } from "./client"
import { modelAvailabilityService } from "./model-availability"
import { parseOpenAIResponse } from "./utils"
import { analysisResponseSchema } from "@/lib/validations/analysis"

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
      const model: AnalysisModel = (request.model as AnalysisModel) || "GPT_5"
      const config = getAnalysisConfig(model)

      // Check model availability
      const isModelAvailable = await modelAvailabilityService.isModelAvailable(
        model
      )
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

      // Parse the JSON response with robust error handling
      interface ParsedAnalysisData {
        scores?: {
          uniqueness?: string
          stickiness?: string
          growthTrend?: string
          pricingPotential?: string
          upsellPotential?: string
          customerPurchasingPower?: string
        }
        improvements?: string[]
        coreFeatures?: string[]
        recommendedTechStack?: Record<
          string,
          { suggestions: string[]; reasoning: string }
        >
        pricingModel?: {
          operationalCosts?: {
            hosting?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            database?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            apis?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            cdn?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            authentication?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            email?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            monitoring?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            backup?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            support?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            compliance?: {
              service: string
              monthlyCost: string
              reasoning: string
            }
            totalMonthlyCost: string
            costPerUser: string
          }
          basicPlan?: { price?: string; features?: string[] }
          proPlan?: { price?: string; features?: string[] }
          enterprisePlan?: { price?: string; features?: string[] }
        }
      }

      let analysisData: ParsedAnalysisData
      try {
        analysisData = parseOpenAIResponse(content)
        console.log("🔍 Raw OpenAI Response:")
        console.log(JSON.stringify(analysisData, null, 2))
      } catch (parseError) {
        console.error("❌ JSON parsing failed:", parseError)
        return {
          success: false,
          error:
            "Failed to parse OpenAI response. The model returned invalid JSON.",
        }
      }

      // Validate the parsed data structure
      if (!analysisData || typeof analysisData !== "object") {
        return {
          success: false,
          error: "OpenAI response is not a valid object. Please try again.",
        }
      }

      // Validate the analysis data against our Zod schema
      const validationResult = analysisResponseSchema.safeParse({
        success: true,
        data: {
          id: `temp_${Date.now()}`,
          projectId,
          projectName: request.projectName,
          projectDescription: request.projectDescription,
          analysis: analysisData,
          metadata: {
            modelUsed: config.model,
            generatedAt: new Date(),
            processingTime: 0,
            tokensUsed: 0,
          },
          status: "completed" as const,
        },
      })

      if (!validationResult.success) {
        console.error(
          "❌ Zod validation failed:",
          validationResult.error.errors
        )
        console.warn("🔄 Attempting to create fallback analysis structure...")

        // Create fallback structure for missing fields
        analysisData = {
          scores: analysisData.scores || {
            uniqueness: "5/10 - Unable to assess uniqueness",
            stickiness: "5/10 - Unable to assess stickiness",
            growthTrend: "5/10 - Unable to assess growth trend",
            pricingPotential: "5/10 - Unable to assess pricing potential",
            upsellPotential: "5/10 - Unable to assess upsell potential",
            customerPurchasingPower: "5/10 - Unable to assess purchasing power",
          },
          improvements: analysisData.improvements || [
            "Unable to generate improvements due to response format issues",
          ],
          coreFeatures: analysisData.coreFeatures || [
            "Unable to generate features due to response format issues",
          ],
          recommendedTechStack: analysisData.recommendedTechStack || {
            frontend: {
              suggestions: ["Unable to generate"],
              reasoning: "Response format issue",
            },
          },
          pricingModel: analysisData.pricingModel || {
            operationalCosts: {
              hosting: {
                service: "Vercel/AWS",
                monthlyCost: "$50/month",
                reasoning: "Basic hosting for MVP with moderate traffic",
              },
              database: {
                service: "PostgreSQL/Supabase",
                monthlyCost: "$25/month",
                reasoning: "Database hosting and management",
              },
              authentication: {
                service: "Auth0/Supabase Auth",
                monthlyCost: "$15/month",
                reasoning: "User authentication and management",
              },
              email: {
                service: "SendGrid/Resend",
                monthlyCost: "$20/month",
                reasoning: "Transactional emails and notifications",
              },
              totalMonthlyCost: "$110/month",
              costPerUser: "$2.20/user",
            },
            basicPlan: { price: "$29/month", features: ["Basic features"] },
            proPlan: { price: "$99/month", features: ["Pro features"] },
            enterprisePlan: {
              price: "$299/month",
              features: ["Enterprise features"],
            },
          },
        }
      }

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
          recommendedTechStack: analysisData.recommendedTechStack || {
            frontend: {
              suggestions: ["Unable to generate"],
              reasoning: "Response format issue",
            },
          },
          pricingModel: {
            operationalCosts: analysisData.pricingModel?.operationalCosts || {
              hosting: {
                service: "Vercel/AWS",
                monthlyCost: "$50/month",
                reasoning: "Basic hosting for MVP with moderate traffic",
              },
              database: {
                service: "PostgreSQL/Supabase",
                monthlyCost: "$25/month",
                reasoning: "Database hosting and management",
              },
              authentication: {
                service: "Auth0/Supabase Auth",
                monthlyCost: "$15/month",
                reasoning: "User authentication and management",
              },
              email: {
                service: "SendGrid/Resend",
                monthlyCost: "$20/month",
                reasoning: "Transactional emails and notifications",
              },
              totalMonthlyCost: "$110/month",
              costPerUser: "$2.20/user",
            },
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

    return {
      valid: errors.length === 0,
      errors,
    }
  }

  estimateCost(model: AnalysisModel, estimatedTokens: number): number {
    // COST_ESTIMATES is now imported at the top
    const modelId = ANALYSIS_MODELS[model]
    const costs = COST_ESTIMATES[modelId]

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
