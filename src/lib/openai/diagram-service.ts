// System architecture diagram generation service using OpenAI
// Handles API calls, response parsing, and error management for diagram generation
// Provides a singleton service pattern for consistent diagram generation

import { openai } from "./client"
import { createDiagramPrompt } from "./prompts"
import { getDiagramConfig } from "./config"
import { DiagramModel, DIAGRAM_MODELS } from "./client"
import { modelAvailabilityService } from "./model-availability"
import { parseOpenAIResponse } from "./utils"
import { CoreFeatures, RecommendedTechStack } from "@/types/analysis-report"

export interface DiagramGenerationRequest {
  projectName: string
  projectDescription: string
  coreFeatures: CoreFeatures
  recommendedTechStack: RecommendedTechStack
  model?: string
}

export interface SystemArchitectureComponent {
  name: string
  description: string
  technologies: string[]
}

export interface DataFlow {
  from: string
  to: string
  description: string
}

export interface SystemArchitectureDiagram {
  diagram: string
  components: SystemArchitectureComponent[]
  dataFlows: DataFlow[]
}

export interface DiagramResponse {
  success: boolean
  data?: {
    systemArchitecture: SystemArchitectureDiagram
  }
  error?: string
  usage?: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
}

export class DiagramService {
  private static instance: DiagramService

  private constructor() {}

  public static getInstance(): DiagramService {
    if (!DiagramService.instance) {
      DiagramService.instance = new DiagramService()
    }
    return DiagramService.instance
  }

  async generateDiagram(
    request: DiagramGenerationRequest
  ): Promise<DiagramResponse> {
    const startTime = Date.now()

    try {
      const model: DiagramModel = (request.model as DiagramModel) || "GPT_5"
      const config = getDiagramConfig(model)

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

      const prompt = createDiagramPrompt(
        request.projectName,
        request.projectDescription,
        request.coreFeatures,
        request.recommendedTechStack
      )

      // Call OpenAI API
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
      let diagramData: any
      try {
        diagramData = parseOpenAIResponse(content)
        console.log("🔍 Raw OpenAI Diagram Response:")
        console.log(JSON.stringify(diagramData, null, 2))
      } catch (parseError) {
        console.error("❌ JSON parsing failed:", parseError)
        return {
          success: false,
          error:
            "Failed to parse OpenAI response. The model returned invalid JSON.",
        }
      }

      // Validate the parsed data structure
      if (!diagramData || typeof diagramData !== "object") {
        return {
          success: false,
          error: "OpenAI response is not a valid object. Please try again.",
        }
      }

      // Extract the system architecture diagram data
      const systemArchitecture = diagramData.systemArchitecture

      if (!systemArchitecture || !systemArchitecture.diagram) {
        return {
          success: false,
          error:
            "OpenAI response does not contain a valid system architecture diagram.",
        }
      }

      const processingTime = Date.now() - startTime

      const response: DiagramResponse = {
        success: true,
        data: {
          systemArchitecture: {
            diagram: systemArchitecture.diagram,
            components: systemArchitecture.components || [],
            dataFlows: systemArchitecture.dataFlows || [],
          },
        },
        usage: {
          promptTokens: completion.usage?.prompt_tokens || 0,
          completionTokens: completion.usage?.completion_tokens || 0,
          totalTokens: completion.usage?.total_tokens || 0,
        },
      }

      console.log("📊 Final Diagram Response:")
      console.log(JSON.stringify(response, null, 2))

      return response
    } catch (error) {
      console.error("Diagram generation failed:", error)

      return {
        success: false,
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      }
    }
  }

  async validateDiagramRequest(
    request: DiagramGenerationRequest
  ): Promise<{ valid: boolean; errors: string[] }> {
    const errors: string[] = []

    if (!request.projectName?.trim()) {
      errors.push("Project name is required")
    }

    if (!request.projectDescription?.trim()) {
      errors.push("Project description is required")
    }

    if (!request.coreFeatures) {
      errors.push("Core features are required")
    }

    if (!request.recommendedTechStack) {
      errors.push("Recommended tech stack is required")
    }

    return {
      valid: errors.length === 0,
      errors,
    }
  }
}

// Export singleton instance
export const diagramService = DiagramService.getInstance()
