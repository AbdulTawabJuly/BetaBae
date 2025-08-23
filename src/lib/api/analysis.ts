import { ProjectAnalysisRequest, AnalysisResponse } from "@/types/analysis"
import { AnalysisReport } from "@/types/analysis-report"

const API_BASE_URL = "/api/analysis"

// Generate analysis for a project
export async function analyzeProject(
  analysisData: ProjectAnalysisRequest
): Promise<AnalysisResponse> {
  console.log('🔄 ANALYZING PROJECT:', {
    timestamp: new Date().toISOString(),
    projectName: analysisData.projectName,
    model: analysisData.model
  })
  try {
    const response = await fetch(API_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(analysisData),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to generate analysis")
    }

    return data
  } catch (error) {
    console.error("Error generating analysis:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to generate analysis",
    }
  }
}

// Get cost estimate for analysis
export async function getAnalysisCostEstimate(
  analysisData: ProjectAnalysisRequest
): Promise<{
  success: boolean
  data?: {
    estimatedCost: number
    estimatedTokens: number
    model: string
  }
  error?: string
}> {
  try {
    const response = await fetch(`${API_BASE_URL}/cost-estimate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(analysisData),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to get cost estimate")
    }

    return data
  } catch (error) {
    console.error("Error getting cost estimate:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to get cost estimate",
    }
  }
}

// Get available models
export async function getAvailableModels(): Promise<{
  success: boolean
  data?: {
    models: Array<{
      id: string
      displayName: string
      supportedParameters: string[]
      capabilities: string[]
    }>
    defaultModel: string
  }
  error?: string
}> {
  try {
    const response = await fetch(`${API_BASE_URL}/models`)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to get available models")
    }

    return data
  } catch (error) {
    console.error("Error getting available models:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to get available models",
    }
  }
}

// Health check for analysis service
export async function checkAnalysisHealth(): Promise<{
  success: boolean
  data?: {
    status: string
    openaiStatus: string
    availableModels: string[]
    timestamp: string
  }
  error?: string
}> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to check analysis health")
    }

    return data
  } catch (error) {
    console.error("Error checking analysis health:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to check analysis health",
    }
  }
}

// Create analysis report in database
export async function createAnalysisReport(
  reportData: {
    userId: string
    projectId: string
    projectName: string
    projectDescription: string
    analysis: Record<string, unknown>
    metadata: Record<string, unknown>
  }
): Promise<{
  success: boolean
  data?: AnalysisReport
  error?: string
}> {
  try {
    const response = await fetch("/api/analysis-reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reportData),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to create analysis report")
    }

    return data
  } catch (error) {
    console.error("Error creating analysis report:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to create analysis report",
    }
  }
}

// Get analysis report by project ID
export async function getAnalysisReportByProjectId(
  projectId: string
): Promise<{
  success: boolean
  data?: AnalysisReport
  error?: string
}> {
  try {
    const response = await fetch(`/api/analysis-reports/project/${projectId}`)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to get analysis report")
    }

    return data
  } catch (error) {
    console.error("Error getting analysis report:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to get analysis report",
    }
  }
}
