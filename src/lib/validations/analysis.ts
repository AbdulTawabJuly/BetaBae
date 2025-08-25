// Zod validation schemas for OpenAI analysis requests and responses
// Ensures data integrity and provides type-safe validation
// Validates input constraints and response structure

import { z } from "zod"

export const analysisRequestSchema = z.object({
  projectName: z
    .string()
    .min(1, "Project name is required")
    .max(100, "Project name must be less than 100 characters")
    .trim(),

  projectDescription: z
    .string()
    .min(10, "Project description must be at least 10 characters")
    .max(2000, "Project description must be less than 2000 characters")
    .trim(),

  model: z
    .enum(["GPT_5"])
    .optional()
    .default("GPT_5"),
})

export const analysisResponseSchema = z.object({
  success: z.boolean(),
  data: z
    .object({
      id: z.string(),
      projectId: z.string(),
      projectName: z.string(),
      projectDescription: z.string(),
      analysis: z.object({
        scores: z.object({
          uniqueness: z.string(),
          stickiness: z.string(),
          growthTrend: z.string(),
          pricingPotential: z.string(),
          upsellPotential: z.string(),
          customerPurchasingPower: z.string(),
        }),
        improvements: z.union([
          z.array(z.string()),
          z.record(z.array(z.string()))
        ]),
        coreFeatures: z.union([
          z.array(z.string()),
          z.object({
            mvpEssentials: z.array(z.object({
              name: z.string(),
              description: z.string(),
              implementation: z.string(),
            })),
            competitiveAdvantages: z.array(z.object({
              name: z.string(),
              description: z.string(),
              implementation: z.string(),
            })),
            userRetention: z.array(z.object({
              name: z.string(),
              description: z.string(),
              implementation: z.string(),
            })),
          })
        ]),
        competitorSnapshot: z.array(z.object({
          name: z.string(),
          description: z.string(),
          strengths: z.array(z.string()),
          weaknesses: z.array(z.string()),
          imageDescription: z.string(),
          pricing: z.string(),
        })),
        recommendedTechStack: z.record(z.object({
          suggestions: z.array(z.string()),
          reasoning: z.string(),
        })),
        pricingModel: z.object({
          basicPlan: z.object({
            price: z.string(),
            features: z.array(z.string()),
          }),
          proPlan: z.object({
            price: z.string(),
            features: z.array(z.string()),
          }),
          enterprisePlan: z.object({
            price: z.string(),
            features: z.array(z.string()),
          }),
        }),
      }),
      metadata: z.object({
        modelUsed: z.string(),
        generatedAt: z.date(),
        processingTime: z.number(),
        tokensUsed: z.number(),
      }),
      status: z.enum(["pending", "completed", "failed"]),
      error: z.string().optional(),
    })
    .optional(),
  error: z.string().optional(),
  usage: z
    .object({
      promptTokens: z.number(),
      completionTokens: z.number(),
      totalTokens: z.number(),
    })
    .optional(),
})

export type AnalysisRequestInput = z.infer<typeof analysisRequestSchema>
export type AnalysisResponseOutput = z.infer<typeof analysisResponseSchema>
