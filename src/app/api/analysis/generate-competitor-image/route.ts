import { NextRequest, NextResponse } from "next/server"
import { imageGenerationService } from "@/lib/openai/image-service"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { imageDescription, competitorName } = body

    if (!imageDescription) {
      return NextResponse.json(
        { error: "Image description is required" },
        { status: 400 }
      )
    }

    console.log(`🎨 Generating image for competitor: ${competitorName}`)

    const result = await imageGenerationService.generateCompetitorImage(imageDescription)

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Failed to generate image" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data: {
        imageUrl: result.data?.url,
        revisedPrompt: result.data?.revisedPrompt,
        estimatedCost: imageGenerationService.estimateCost("1792x1024", "hd"),
      },
    })
  } catch (error) {
    console.error("❌ Error generating competitor image:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
