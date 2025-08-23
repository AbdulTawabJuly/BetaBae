// API route for getting analysis reports by project ID
// Handles GET requests to fetch analysis report for a specific project

import { NextRequest, NextResponse } from "next/server"
import { analysisReportService } from "@/lib/services/analysis-report-service"
import { AnalysisReport } from "@/types/analysis-report"

// GET /api/analysis-reports/project/[projectId] - Get analysis report by project ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
): Promise<NextResponse<{ success: boolean; data?: AnalysisReport; error?: string }>> {
  try {
    const { projectId } = await params

    if (!projectId) {
      return NextResponse.json(
        {
          success: false,
          error: "Project ID is required",
        },
        { status: 400 }
      )
    }

    console.log("📊 Getting analysis report for project:", projectId)

    const result = await analysisReportService.getAnalysisReportByProjectId(projectId)

    if (result.success) {
      return NextResponse.json(
        {
          success: true,
          data: result.data,
        },
        { status: 200 }
      )
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error || "Failed to get analysis report",
        },
        { status: 404 }
      )
    }
  } catch (error) {
    console.error("Error getting analysis report:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to get analysis report",
      },
      { status: 500 }
    )
  }
}