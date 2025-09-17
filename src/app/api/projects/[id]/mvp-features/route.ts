import { NextRequest, NextResponse } from "next/server"
import { analysisReportService } from "@/lib/services/analysis-report-service"
import { MvpFeaturesResponse } from "@/types/analysis-report"

/**
 * GET /api/projects/[id]/mvp-features
 * Get MVP features for a specific project
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<MvpFeaturesResponse>> {
  try {
    const { id: projectId } = await params

    if (!projectId) {
      return NextResponse.json(
        {
          success: false,
          error: "Project ID is required",
        },
        { status: 400 }
      )
    }

    console.log("🔍 API: Fetching MVP features for project:", projectId)

    const result = await analysisReportService.getMvpFeatures(projectId)

    if (!result.success) {
      return NextResponse.json(result, { status: 404 })
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error("❌ API Error fetching MVP features:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    )
  }
}
