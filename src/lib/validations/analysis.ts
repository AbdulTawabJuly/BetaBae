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
    .enum(["GPT_4O", "GPT_4O_MINI", "GPT_4_TURBO", "GPT_3_5_TURBO"])
    .optional()
    .default("GPT_4O"),

  additionalContext: z
    .string()
    .max(1000, "Additional context must be less than 1000 characters")
    .optional(),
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
        summary: z.string(),
        keyInsights: z.array(z.string()),
        recommendations: z.array(z.string()),
        marketAnalysis: z.string(),
        technicalAssessment: z.string(),
        riskFactors: z.array(z.string()),
        opportunities: z.array(z.string()),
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
