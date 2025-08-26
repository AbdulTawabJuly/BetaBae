// DALL-E image generation service for competitor analysis
// Handles image generation using OpenAI's DALL-E API
// Provides type-safe image generation with proper error handling

import { openai } from "./client"

export interface ImageGenerationRequest {
  prompt: string
  size?: "1024x1024" | "1792x1024" | "1024x1792"
  quality?: "standard" | "hd"
  style?: "vivid" | "natural"
}

export interface ImageGenerationResponse {
  success: boolean
  data?: {
    url: string
    revisedPrompt?: string
  }
  error?: string
}

export class ImageGenerationService {
  private static instance: ImageGenerationService

  private constructor() {}

  public static getInstance(): ImageGenerationService {
    if (!ImageGenerationService.instance) {
      ImageGenerationService.instance = new ImageGenerationService()
    }
    return ImageGenerationService.instance
  }

  /**
   * Generate an image using DALL-E 3
   */
  async generateImage(request: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    try {
      console.log("🎨 Generating image with prompt:", request.prompt.substring(0, 100) + "...")

      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: request.prompt,
        size: request.size || "1024x1024",
        quality: request.quality || "standard",
        style: request.style || "natural",
        n: 1,
      })

      const image = response.data?.[0]
      if (!image?.url) {
        throw new Error("No image URL received from DALL-E")
      }

      console.log("✅ Image generated successfully")

      return {
        success: true,
        data: {
          url: image.url,
          revisedPrompt: image.revised_prompt,
        },
      }
    } catch (error) {
      console.error("❌ Image generation failed:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to generate image",
      }
    }
  }

  /**
   * Generate competitor dashboard image from image description
   */
  async generateCompetitorImage(imageDescription: string): Promise<ImageGenerationResponse> {
    const enhancedPrompt = `Create a professional, modern SaaS dashboard screenshot based on this detailed description: ${imageDescription}. 
    
    Requirements:
    - High-quality, realistic dashboard interface
    - Clean, modern design with proper spacing and typography
    - Professional color scheme and layout
    - Include realistic data visualizations, charts, and metrics
    - Ensure the interface looks functional and user-friendly
    - Maintain the specific layout and design elements described
    - Use appropriate UI components like cards, charts, tables, and navigation
    - Include realistic sample data that matches the description
    - Ensure the design is consistent with modern SaaS dashboard standards`

    return this.generateImage({
      prompt: enhancedPrompt,
      size: "1792x1024", // Wider format for dashboard screenshots
      quality: "hd",
      style: "natural",
    })
  }

  /**
   * Estimate cost for image generation
   */
  estimateCost(size: string = "1024x1024", quality: string = "standard"): number {
    // DALL-E 3 pricing (as of 2024)
    const pricing = {
      "1024x1024": { standard: 0.04, hd: 0.08 },
      "1792x1024": { standard: 0.08, hd: 0.12 },
      "1024x1792": { standard: 0.08, hd: 0.12 },
    }

    const sizePricing = pricing[size as keyof typeof pricing]
    if (!sizePricing) {
      return 0.04 // Default to 1024x1024 standard
    }

    return sizePricing[quality as keyof typeof sizePricing] || 0.04
  }
}

// Export singleton instance
export const imageGenerationService = ImageGenerationService.getInstance()
