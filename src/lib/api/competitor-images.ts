// Frontend API utilities for competitor image generation
// Provides type-safe functions for calling the image generation API

export interface GenerateCompetitorImageRequest {
  imageDescription: string
  competitorName: string
}

export interface GenerateCompetitorImageResponse {
  success: boolean
  data?: {
    imageUrl: string
    revisedPrompt?: string
    estimatedCost: number
  }
  error?: string
}

/**
 * Generate a competitor dashboard image using DALL-E
 */
export async function generateCompetitorImage(
  request: GenerateCompetitorImageRequest
): Promise<GenerateCompetitorImageResponse> {
  try {
    const response = await fetch("/api/analysis/generate-competitor-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    })

    const data = await response.json()

    if (!response.ok) {
      return {
        success: false,
        error: data.error || "Failed to generate image",
      }
    }

    return data
  } catch (error) {
    console.error("❌ Error calling image generation API:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Network error",
    }
  }
}

/**
 * Download and save image to local storage (for caching)
 */
export async function downloadAndCacheImage(
  imageUrl: string,
  competitorName: string
): Promise<string> {
  try {
    const response = await fetch(imageUrl)
    const blob = await response.blob()
    
    // Convert to base64 for local storage
    const reader = new FileReader()
    return new Promise((resolve, reject) => {
      reader.onload = () => {
        const base64 = reader.result as string
        // Store in localStorage with competitor name as key
        const key = `competitor-image-${competitorName.toLowerCase().replace(/\s+/g, '-')}`
        localStorage.setItem(key, base64)
        resolve(base64)
      }
      reader.onerror = reject
      reader.readAsDataURL(blob)
    })
  } catch (error) {
    console.error("❌ Error downloading image:", error)
    throw error
  }
}

/**
 * Get cached image from local storage
 */
export function getCachedImage(competitorName: string): string | null {
  const key = `competitor-image-${competitorName.toLowerCase().replace(/\s+/g, '-')}`
  return localStorage.getItem(key)
}

/**
 * Clear cached image
 */
export function clearCachedImage(competitorName: string): void {
  const key = `competitor-image-${competitorName.toLowerCase().replace(/\s+/g, '-')}`
  localStorage.removeItem(key)
}
