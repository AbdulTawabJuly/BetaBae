// Validation schemas for diagram requests
// Ensures proper request format and required fields
// Provides consistent validation across API routes

import { z } from "zod"

export const generateDiagramSchema = z.object({
  projectId: z.string().min(1, "Project ID is required"),
  userId: z.string().min(1, "User ID is required"),
  projectName: z.string().min(1, "Project name is required"),
  projectDescription: z.string().min(1, "Project description is required"),
  coreFeatures: z.any(),
  recommendedTechStack: z.any(),
  model: z.string().optional(),
})

export type GenerateDiagramRequest = z.infer<typeof generateDiagramSchema>

export const diagramResponseSchema = z.object({
  success: z.boolean(),
  data: z
    .object({
      id: z.string(),
      userId: z.string(),
      projectId: z.string(),
      systemArchitecture: z.any(),
      createdAt: z.date().optional(),
      updatedAt: z.date().optional(),
    })
    .optional(),
  error: z.string().optional(),
})

export type DiagramResponse = z.infer<typeof diagramResponseSchema>
