// Health check endpoint for analysis API
// Monitors OpenAI service availability and configuration
// Provides system status and configuration information

import { NextResponse } from "next/server"
import { openai, ANALYSIS_MODELS, DEFAULT_ANALYSIS_MODEL } from "@/lib/openai"
import { rateLimiters } from "@/lib/openai/utils"

export async function GET() {
  try {
    // Check if OpenAI API key is configured
    const hasApiKey = !!process.env.OPENAI_API_KEY

    // Check rate limiting status
    const rateLimitStatus = {
      perMinute: {
        canMakeRequest: rateLimiters.perMinute.canMakeRequest(),
        waitTime: rateLimiters.perMinute.getWaitTime(),
      },
      perHour: {
        canMakeRequest: rateLimiters.perHour.canMakeRequest(),
        waitTime: rateLimiters.perHour.getWaitTime(),
      },
    }

    // Test OpenAI connection (optional - can be disabled for performance)
    let openaiStatus = "unknown"
    try {
      // Simple test to check if OpenAI is accessible
      await openai.models.list()
      openaiStatus = "connected"
    } catch (error) {
      openaiStatus = "error"
    }

    return NextResponse.json(
      {
        success: true,
        status: "healthy",
        timestamp: new Date().toISOString(),
        services: {
          openai: {
            status: openaiStatus,
            hasApiKey,
            defaultModel: DEFAULT_ANALYSIS_MODEL,
            availableModels: Object.keys(ANALYSIS_MODELS),
          },
          rateLimiting: rateLimitStatus,
        },
        configuration: {
          environment: process.env.NODE_ENV || "development",
          maxTokens: 4000,
          timeout: 30000,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Health check error:", error)
    return NextResponse.json(
      {
        success: false,
        status: "unhealthy",
        error: "Health check failed",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    )
  }
}
