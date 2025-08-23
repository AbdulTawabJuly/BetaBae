// Health check endpoint for analysis API
// Monitors OpenAI service availability and configuration
// Provides system status and configuration information

import { NextResponse } from "next/server"
import { ANALYSIS_MODELS } from "@/lib/openai"
import { rateLimiters } from "@/lib/openai/utils"
import { modelAvailabilityService } from "@/lib/openai/model-availability"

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

    // Get model availability status
    const availabilityStatus = await modelAvailabilityService.getAvailabilityStatus()
    const cacheInfo = modelAvailabilityService.getCacheInfo()
    
    const openaiStatus = availabilityStatus.error ? "error" : "connected"

    return NextResponse.json(
      {
        success: true,
        status: "healthy",
        timestamp: new Date().toISOString(),
        services: {
          openai: {
            status: openaiStatus,
            hasApiKey,
            defaultModel: "GPT_5",
            availableModels: availabilityStatus.available,
            unavailableModels: availabilityStatus.unavailable,
            totalModels: Object.keys(ANALYSIS_MODELS).length,
          },
          modelAvailability: {
            lastChecked: cacheInfo.lastCheck?.toISOString(),
            cacheStale: cacheInfo.isStale,
            cacheDurationMs: cacheInfo.cacheDurationMs,
            availableCount: cacheInfo.availableCount,
            totalCount: cacheInfo.totalCount,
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
