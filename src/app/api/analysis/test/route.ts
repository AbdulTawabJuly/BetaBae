// Test endpoint for analysis API with console logging
// Provides a quick way to test the analysis functionality
// Console logs the full response in the backend terminal

import { NextRequest, NextResponse } from "next/server"
import { analysisService } from "@/lib/openai"

export async function GET() {
  try {
    // Sample project data for testing
    const sampleProject = {
      projectName: "TaskFlow Pro",
      projectDescription: "A comprehensive project management SaaS that combines task tracking, team collaboration, and AI-powered insights to help teams work more efficiently. Features include real-time collaboration, automated workflow optimization, and predictive analytics for project timelines.",
      model: "GPT_4O" as const,
    }

    console.log("🚀 Starting analysis for sample project...")
    console.log("📋 Project Details:", JSON.stringify(sampleProject, null, 2))

    // Generate analysis for the sample project
    const analysisResponse = await analysisService.generateAnalysis(
      sampleProject,
      "test_project_123"
    )

    console.log("✅ Analysis completed!")
    console.log("📊 Full Analysis Response:")
    console.log(JSON.stringify(analysisResponse, null, 2))

    return NextResponse.json(
      {
        success: true,
        message: "Test analysis completed - check your terminal for the full response",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("❌ Test API error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Test analysis failed",
        message: "Make sure your OpenAI API key is configured correctly",
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { projectName, projectDescription, model } = body

    if (!projectName || !projectDescription) {
      return NextResponse.json(
        {
          success: false,
          error: "Project name and description are required",
        },
        { status: 400 }
      )
    }

    const testProject = {
      projectName,
      projectDescription,
      model: model || "GPT_4O",
    }

    console.log("🚀 Starting analysis for custom project...")
    console.log("📋 Project Details:", JSON.stringify(testProject, null, 2))

    // Generate analysis for the provided project
    const analysisResponse = await analysisService.generateAnalysis(
      testProject,
      `test_${Date.now()}`
    )

    console.log("✅ Analysis completed!")
    console.log("📊 Full Analysis Response:")
    console.log(JSON.stringify(analysisResponse, null, 2))

    return NextResponse.json(
      {
        success: true,
        message: "Custom analysis completed - check your terminal for the full response",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("❌ Test API error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Test analysis failed",
      },
      { status: 500 }
    )
  }
}
