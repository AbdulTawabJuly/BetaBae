// API route for generating system architecture diagrams
// Handles diagram generation requests and returns the generated diagram
// Uses OpenAI to create the system architecture diagram

import { NextRequest, NextResponse } from "next/server"
import { diagramService } from "@/lib/openai"
import { diagramDatabaseService } from "@/lib/services/diagram-service"
import { generateDiagramSchema } from "@/lib/validations/diagram"

export async function POST(request: NextRequest) {
  try {
    console.log("📥 Received diagram generation request")
    const body = await request.json()
    console.log("📋 Request body:", JSON.stringify(body))

    // Validate request body
    console.log("🔍 Validating request body...")
    const validationResult = generateDiagramSchema.safeParse(body)
    if (!validationResult.success) {
      console.error("❌ Validation failed:", validationResult.error.errors)
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request body",
          details: validationResult.error.errors,
        },
        { status: 400 }
      )
    }
    console.log("✅ Validation successful")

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
    console.log("🤖 Calling OpenAI diagram service...")
    console.log("Project:", projectName)
    console.log("Model:", model || "default")
    
    const diagramResult = await diagramService.generateDiagram({
      projectName,
      projectDescription,
      coreFeatures,
      recommendedTechStack,
      model,
    })
    console.log("📊 OpenAI diagram service response:", diagramResult.success ? "Success" : "Failed")
    
    if (!diagramResult.success || !diagramResult.data) {
      console.error("❌ OpenAI diagram generation failed:", diagramResult.error)
      return NextResponse.json(
        {
          success: false,
          error: diagramResult.error || "Failed to generate diagram",
        },
        { status: 500 }
      )
    }
    console.log("✅ OpenAI diagram generation successful")

    // Save the diagram to the database
    console.log("💾 Saving diagram to database...")
    console.log("User ID:", userId)
    console.log("Project ID:", projectId)
    
    const savedDiagram = await diagramDatabaseService.createOrUpdateDiagram(
      userId,
      projectId,
      diagramResult.data.systemArchitecture
    )
    console.log("✅ Diagram saved to database:", savedDiagram.id)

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
