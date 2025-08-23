// Main analysis API route for generating project analysis reports
// Handles POST requests with project data and returns comprehensive analysis
// Integrates with OpenAI service for AI-powered project evaluation

import { NextRequest, NextResponse } from "next/server"
import { analysisService } from "@/lib/openai"
import { analysisRequestSchema } from "@/lib/validations/analysis"
import { rateLimiters } from "@/lib/openai/utils"

export async function POST(request: NextRequest) {
  try {
    // Rate limiting check
    if (!rateLimiters.perMinute.canMakeRequest()) {
      return NextResponse.json(
        {
          success: false,
          error: "Rate limit exceeded. Please try again in a minute.",
        },
        { status: 429 }
      )
    }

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

    // Generate analysis using the service
    const analysisResponse = await analysisService.generateAnalysis(
      {
        projectName,
        projectDescription,
        model,
        additionalContext,
      },
      `project_${Date.now()}` // Generate a temporary project ID
    )

    if (!analysisResponse.success) {
      return NextResponse.json(
        {
          success: false,
          error: analysisResponse.error || "Analysis generation failed",
        },
        { status: 500 }
      )
    }

    return NextResponse.json(analysisResponse, { status: 200 })
  } catch (error) {
    console.error("Analysis API error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: "Analysis API is running",
      endpoints: {
        POST: "/api/analysis - Generate project analysis",
        GET: "/api/analysis/health - Check API health",
      },
    },
    { status: 200 }
  )
}
