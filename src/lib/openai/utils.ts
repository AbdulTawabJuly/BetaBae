// Utility functions for OpenAI API integration and analysis processing
// Provides rate limiting, cost calculation, response parsing, and helper functions
// Ensures robust error handling and efficient API usage

import { AnalysisModel, ANALYSIS_MODELS } from "./client"
import { COST_ESTIMATES } from "./config"

export class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests: number
  private readonly timeWindow: number

  constructor(maxRequests: number, timeWindowMs: number) {
    this.maxRequests = maxRequests
    this.timeWindow = timeWindowMs
  }

  canMakeRequest(): boolean {
    const now = Date.now()
    this.requests = this.requests.filter((time) => now - time < this.timeWindow)

    if (this.requests.length >= this.maxRequests) {
      return false
    }

    this.requests.push(now)
    return true
  }

  getWaitTime(): number {
    if (this.requests.length === 0) return 0

    const oldestRequest = Math.min(...this.requests)
    const now = Date.now()
    return Math.max(0, this.timeWindow - (now - oldestRequest))
  }
}

export const rateLimiters = {
  perMinute: new RateLimiter(10, 60 * 1000),
  perHour: new RateLimiter(100, 60 * 60 * 1000),
}

export function parseOpenAIResponse(content: string): Record<string, unknown> {
  if (!content || typeof content !== 'string') {
    throw new Error("Invalid content provided for parsing")
  }

  try {
    // Try to parse as JSON first
    return JSON.parse(content)
  } catch {
    // If JSON parsing fails, try to extract JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0])
      } catch {
        console.warn("Failed to parse extracted JSON")
        throw new Error("Failed to parse OpenAI response as JSON")
      }
    }
    
    // Try to find and extract partial JSON
    const partialMatch = content.match(/\{[^}]*\}/)
    if (partialMatch) {
      console.warn("Found partial JSON, attempting to repair...")
      try {
        // Try to complete the partial JSON
        const repaired = partialMatch[0] + '}'
        return JSON.parse(repaired)
      } catch (e) {
        console.warn("Failed to repair partial JSON:", e)
      }
    }
    
    throw new Error("No valid JSON found in OpenAI response")
  }
}

export function estimateTokenCount(text: string): number {
  // Rough estimation: 1 token ≈ 4 characters for English text
  return Math.ceil(text.length / 4)
}

export function calculateCost(
  model: AnalysisModel,
  inputTokens: number,
  outputTokens: number
): number {
  const modelKey = ANALYSIS_MODELS[model]
  const costs = COST_ESTIMATES[modelKey]
  if (!costs) return 0

  const inputCost = (inputTokens / 1000) * costs.input
  const outputCost = (outputTokens / 1000) * costs.output

  return inputCost + outputCost
}

export function formatCost(cost: number): string {
  return `$${cost.toFixed(4)}`
}

export function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  return new Promise((resolve, reject) => {
    let retries = 0

    const attempt = async () => {
      try {
        const result = await fn()
        resolve(result)
      } catch (error) {
        retries++

        if (retries >= maxRetries) {
          reject(error)
          return
        }

        const delay = baseDelay * Math.pow(2, retries - 1)
        setTimeout(attempt, delay)
      }
    }

    attempt()
  })
}

export function sanitizeInput(text: string): string {
  return text
    .trim()
    .replace(/\s+/g, " ") // Replace multiple spaces with single space
    .replace(/[<>]/g, "") // Remove potential HTML tags
}

export function validateModelAvailability(model: AnalysisModel): boolean {
  const availableModels: AnalysisModel[] = ["GPT_5"]
  return availableModels.includes(model)
}


