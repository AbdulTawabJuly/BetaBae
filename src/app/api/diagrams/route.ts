// API route for listing all diagrams
// Handles GET requests to fetch all diagrams for a user
// Returns a list of diagrams or an empty array

import { NextRequest, NextResponse } from "next/server"
import { diagramDatabaseService } from "@/lib/services/diagram-service"

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "User ID is required",
        },
        { status: 400 }
      )
    }

    // Get all diagrams for the user
    const diagrams = await diagramDatabaseService.getUserDiagrams(userId)

    return NextResponse.json({
      success: true,
      data: diagrams,
    })
  } catch (error) {
    console.error("Error retrieving diagrams:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
