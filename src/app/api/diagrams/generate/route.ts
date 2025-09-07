// API route for generating system architecture diagrams
// Handles diagram generation requests and returns the generated diagram
// Uses OpenAI to create the system architecture diagram

import { NextRequest, NextResponse } from "next/server"
import { diagramService } from "@/lib/openai"
import { diagramDatabaseService } from "@/lib/services/diagram-service"
import { generateDiagramSchema } from "@/lib/validations/diagram"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate request body
    const validationResult = generateDiagramSchema.safeParse(body)
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request body",
          details: validationResult.error.errors,
        },
        { status: 400 }
      )
    }

    const {
      projectId,
      userId,
      projectName,
      projectDescription,
      coreFeatures,
      recommendedTechStack,
      model,
    } = validationResult.data

    // Generate diagram using OpenAI
    const diagramResult = await diagramService.generateDiagram({
      projectName,
      projectDescription,
      coreFeatures,
      recommendedTechStack,
      model,
    })

    if (!diagramResult.success || !diagramResult.data) {
      return NextResponse.json(
        {
          success: false,
          error: diagramResult.error || "Failed to generate diagram",
        },
        { status: 500 }
      )
    }

    // Save the diagram to the database
    const savedDiagram = await diagramDatabaseService.createOrUpdateDiagram(
      userId,
      projectId,
      diagramResult.data.systemArchitecture
    )

    return NextResponse.json({
      success: true,
      data: savedDiagram,
      usage: diagramResult.usage,
    })
  } catch (error) {
    console.error("Error generating diagram:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
