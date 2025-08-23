// API route for analysis reports
// Handles CRUD operations for analysis reports via HTTP endpoints
// Provides server-side database operations for analysis data

import { NextRequest, NextResponse } from "next/server"
import { analysisReportService } from "@/lib/services/analysis-report-service"
import { CreateAnalysisReportRequest, AnalysisReport } from "@/types/analysis-report"

// POST /api/analysis-reports - Create a new analysis report
export async function POST(
  request: NextRequest
): Promise<NextResponse<{ success: boolean; data?: AnalysisReport; error?: string }>> {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.userId || !body.projectId || !body.projectName || !body.analysis) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: userId, projectId, projectName, analysis",
        },
        { status: 400 }
      )
    }

    const reportData: CreateAnalysisReportRequest = {
      userId: body.userId,
      projectId: body.projectId,
      projectName: body.projectName,
      projectDescription: body.projectDescription,
      analysis: body.analysis,
      metadata: body.metadata,
    }

    console.log("📝 Creating analysis report via API:", {
      projectId: reportData.projectId,
      projectName: reportData.projectName,
    })

    const result = await analysisReportService.createAnalysisReport(reportData)

    if (result.success) {
      return NextResponse.json(
        {
          success: true,
          data: result.data,
        },
        { status: 201 }
      )
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error || "Failed to create analysis report",
        },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error("Error creating analysis report:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create analysis report",
      },
      { status: 500 }
    )
  }
}

// GET /api/analysis-reports - Get all analysis reports (for admin)
export async function GET(): Promise<NextResponse<{ success: boolean; data?: AnalysisReport[]; error?: string }>> {
  try {
    const result = await analysisReportService.getAllAnalysisReports()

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
          error: result.error || "Failed to fetch analysis reports",
        },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error("Error fetching analysis reports:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch analysis reports",
      },
      { status: 500 }
    )
  }
}
