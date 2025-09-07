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
import { sanitizeMermaidDiagram } from "@/lib/utils/mermaid-sanitizer"

export interface DiagramGenerationRequest {
  projectName: string
  projectDescription: string
  coreFeatures: CoreFeatures
  recommendedTechStack: RecommendedTechStack
  model?: string
}

export interface SystemArchitectureDiagram {
  diagram: string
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
      console.log("🔄 DiagramService: Starting diagram generation")
      console.log("📝 Request details:", {
        projectName: request.projectName,
        modelRequested: request.model || "default",
      })

      const model: DiagramModel = (request.model as DiagramModel) || "GPT_5"
      const config = getDiagramConfig(model)
      console.log("⚙️ Using model config:", {
        model: config.model,
        maxTokens: config.maxTokens,
        temperature: config.temperature,
      })

      // Check model availability
      console.log("🔍 Checking model availability:", model)
      const isModelAvailable = await modelAvailabilityService.isModelAvailable(
        model
      )
      console.log("📡 Model availability check result:", isModelAvailable)

      if (!isModelAvailable) {
        console.error(`❌ Model ${model} is not available`)
        return {
          success: false,
          error: `Model ${model} is not available in your OpenAI account`,
        }
      }

      console.log("📋 Creating diagram prompt...")
      const prompt = createDiagramPrompt(
        request.projectName,
        request.projectDescription,
        request.coreFeatures,
        request.recommendedTechStack
      )
      console.log("✅ Prompt created")

      // Call OpenAI API
      console.log("🔄 Calling OpenAI API...")
      console.log("System prompt length:", prompt.system.length)
      console.log("User prompt length:", prompt.user.length)

      const completion = await openai.chat.completions.create({
        model: config.model,
        messages: [
          { role: "system", content: `You are an expert system architect. Generate only Mermaid flowchart code. Do not include JSON or explanations. Start with 'flowchart TD'. Use simple alphanumeric IDs and short labels. Limit to 120 lines.` },
          { role: "user", content: createMermaidOnlyUserPrompt(request.projectName, request.projectDescription, request.coreFeatures, request.recommendedTechStack) },
        ],
        max_completion_tokens: config.maxTokens,
        // NOTE: no "reasoning" param in current SDK; we keep prompt concise instead
      })
      console.log("✅ OpenAI API call completed")
      console.log("📊 Token usage:", completion.usage)
      console.log("🔍 Completion choices:", completion.choices?.length || 0)
      console.log("🔍 First choice:", completion.choices[0])
      console.log("🔍 Finish reason:", completion.choices[0]?.finish_reason)

      const content = completion.choices[0]?.message?.content
      console.log("🔍 Content received:", !!content)
      console.log("🔍 Content type:", typeof content)
      console.log("🔍 Content value:", content)
      
      // Check if the model hit token limits
      if (completion.choices[0]?.finish_reason === 'length') {
        console.log("⚠️ Model hit token limit, response may be incomplete")
      }

      if (!content || content.trim() === "") {
        console.error("❌ No content or empty content received from OpenAI")
        console.log("🔄 Attempting retry with simpler prompt...")

        // Try with a much simpler prompt WITHOUT JSON requirement
        const simpleCompletion = await openai.chat.completions.create({
          model: config.model,
          messages: [
            {
              role: "system",
              content: "Generate a simple Mermaid flowchart diagram. Start with 'flowchart TD' and use simple node syntax like A[\"Component Name\"]. No JSON, just the raw Mermaid code.",
            },
            {
              role: "user",
              content: `Create a system architecture diagram for: ${request.projectName}`,
            },
          ],
          max_completion_tokens: 1500,
        })

        const simpleContent = simpleCompletion.choices[0]?.message?.content
        if (!simpleContent || simpleContent.trim() === "") {
          console.log("❌ Even simplified prompt failed, using hardcoded fallback")
          
          // Create a hardcoded fallback diagram
          const fallbackDiagram = {
            systemArchitecture: {
              diagram: `flowchart TD
    A["User Interface"]
    B["${request.projectName} Frontend"]
    C["API Gateway"]
    D["Backend Services"]
    E["Database"]
    F["External APIs"]
    
    A --> B
    B --> C
    C --> D
    D --> E
    C --> F`,
              components: [
                {
                  name: "Frontend",
                  description: "User interface and client-side application",
                  technologies: ["React", "Next.js"]
                },
                {
                  name: "Backend",
                  description: "Server-side logic and API endpoints",
                  technologies: ["Node.js", "API"]
                },
                {
                  name: "Database",
                  description: "Data storage and management",
                  technologies: ["Database"]
                }
              ],
              dataFlows: [
                {
                  from: "Frontend",
                  to: "Backend",
                  description: "User requests and interactions"
                },
                {
                  from: "Backend",
                  to: "Database",
                  description: "Data queries and updates"
                }
              ]
            }
          }
          
          return await this.processContent(
            JSON.stringify(fallbackDiagram),
            startTime,
            { usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 } }
          )
        }

        console.log("✅ Received content from simplified prompt")
        // Directly build response using Mermaid content
        return buildResponseFromMermaid(simpleContent.trim(), startTime, simpleCompletion)
      }

      console.log("📄 Received content length:", content.length)
      // Build response from raw mermaid directly
      return buildResponseFromMermaid(content.trim(), startTime, completion)
    } catch (error) {
      console.error("❌ Diagram generation failed:", error)

      // Log more detailed error information
      if (error instanceof Error) {
        console.error("Error name:", error.name)
        console.error("Error message:", error.message)
        console.error("Error stack:", error.stack)
      } else {
        console.error("Unknown error type:", typeof error)
        console.error("Error value:", error)
      }

      return {
        success: false,
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      }
    }
  }

  private async processContent(
    content: string,
    startTime: number,
    completion: any
  ): Promise<DiagramResponse> {
    // Parse the JSON response with robust error handling
    let diagramData: any
    try {
      console.log("🔄 Parsing OpenAI response...")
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
    console.log("🔍 Validating diagram data structure...")
    if (!diagramData || typeof diagramData !== "object") {
      console.error("❌ Invalid diagram data structure:", diagramData)
      return {
        success: false,
        error: "OpenAI response is not a valid object. Please try again.",
      }
    }

    // Extract the system architecture diagram data
    const systemArchitecture = diagramData.systemArchitecture
    console.log("🔍 Checking system architecture data...")
    console.log("Has systemArchitecture:", !!systemArchitecture)
    console.log(
      "Has diagram property:",
      systemArchitecture && !!systemArchitecture.diagram
    )

    if (!systemArchitecture || !systemArchitecture.diagram) {
      console.error(
        "❌ Missing system architecture or diagram:",
        systemArchitecture
      )
      return {
        success: false,
        error:
          "OpenAI response does not contain a valid system architecture diagram.",
      }
    }

    // Sanitize the Mermaid diagram to fix common syntax issues
    console.log("🧹 Sanitizing Mermaid diagram...")
    const originalDiagram = systemArchitecture.diagram
    const sanitizedDiagram = sanitizeMermaidDiagram(originalDiagram)

    if (originalDiagram !== sanitizedDiagram) {
      console.log("🔧 Diagram was modified during sanitization")
      console.log("Original length:", originalDiagram.length)
      console.log("Sanitized length:", sanitizedDiagram.length)
    } else {
      console.log("✅ Diagram passed sanitization without changes")
    }

    const processingTime = Date.now() - startTime
    console.log("⏱️ Processing time:", processingTime, "ms")

    const response: DiagramResponse = {
      success: true,
      data: {
        systemArchitecture: {
          diagram: sanitizedDiagram, // Use sanitized version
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
  }
}

function createMermaidOnlyUserPrompt(
  projectName: string,
  projectDescription: string,
  coreFeatures: any,
  recommendedTechStack: any
) {
  return `Project: ${projectName}
Description: ${projectDescription}
Core features (summarized): ${Object.values(coreFeatures).flat().map(f=> (f as any).name || f).slice(0,6).join(', ')}
Tech stack (summarized): ${Object.keys(recommendedTechStack).slice(0,8).join(', ')}

Output strictly Mermaid flowchart only. Example format:
flowchart TD
  A["User"] --> B["Frontend"]
  B --> C["API"]
  C --> D[("DB")]

Now generate the real diagram for the project.`
}

async function buildResponseFromMermaid(
  mermaid: string,
  startTime: number,
  completion: any
): Promise<DiagramResponse> {
  const sanitizedDiagram = sanitizeMermaidDiagram(mermaid)
  const processingTime = Date.now() - startTime
  const response: DiagramResponse = {
    success: true,
    data: {
      systemArchitecture: {
        diagram: sanitizedDiagram,
      },
    },
    usage: {
      promptTokens: completion.usage?.prompt_tokens || 0,
      completionTokens: completion.usage?.completion_tokens || 0,
      totalTokens: completion.usage?.total_tokens || 0,
    },
  }
  console.log("📊 Final Diagram Response (from raw Mermaid):")
  console.log(JSON.stringify(response, null, 2))
  return response
}

export async function validateDiagramRequest(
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


// Export singleton instance
export const diagramService = DiagramService.getInstance()
