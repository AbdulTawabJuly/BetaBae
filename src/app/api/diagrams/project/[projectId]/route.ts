// API route for retrieving a project's system architecture diagram
// Handles GET requests to fetch a diagram by project ID
// Returns the stored diagram or a 404 if not found

import { NextRequest, NextResponse } from "next/server"
import { diagramDatabaseService } from "@/lib/services/diagram-service"

interface RouteParams {
  params: {
    projectId: string
  }
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    // In Next.js 14+, we need to await dynamic params
    const { projectId } = await Promise.resolve(params)

    if (!projectId) {
      return NextResponse.json(
        {
          success: false,
          error: "Project ID is required",
        },
        { status: 400 }
      )
    }

    // Get the diagram from the database
    const diagram = await diagramDatabaseService.getDiagramByProjectId(
      projectId
    )

    if (!diagram) {
      return NextResponse.json(
        {
          success: false,
          error: "Diagram not found",
        },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: diagram,
    })
  } catch (error) {
    console.error("Error retrieving diagram:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    // In Next.js 14+, we need to await dynamic params
    const { projectId } = await Promise.resolve(params)

    if (!projectId) {
      return NextResponse.json(
        {
          success: false,
          error: "Project ID is required",
        },
        { status: 400 }
      )
    }

    // Get the diagram to check if it exists
    const diagram = await diagramDatabaseService.getDiagramByProjectId(
      projectId
    )

    if (!diagram) {
      return NextResponse.json(
        {
          success: false,
          error: "Diagram not found",
        },
        { status: 404 }
      )
    }

    // Delete the diagram
    await diagramDatabaseService.deleteDiagram(diagram.id)

    return NextResponse.json({
      success: true,
      message: "Diagram deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting diagram:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
