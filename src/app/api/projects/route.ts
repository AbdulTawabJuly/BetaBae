import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { validateCreateProject } from "@/lib/validations/project"
import { ProjectsResponse, ProjectResponse } from "@/types/project"

// GET /api/projects - Get all projects
export async function GET(): Promise<NextResponse<ProjectsResponse>> {
  try {
    const projects = await prisma.project.findMany({
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json({
      success: true,
      data: projects,
    })
  } catch (error) {
    console.error("Error fetching projects:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch projects",
      },
      { status: 500 }
    )
  }
}

// POST /api/projects - Create a new project
export async function POST(
  request: NextRequest
): Promise<NextResponse<ProjectResponse>> {
  try {
    const body = await request.json()

    // Validate the request data
    const validation = validateCreateProject(body)
    if (!validation.isValid) {
      return NextResponse.json(
        {
          success: false,
          error: `Validation failed: ${validation.errors.join(", ")}`,
        },
        { status: 400 }
      )
    }

    // Create the project
    const project = await prisma.project.create({
      data: {
        name: body.name.trim(),
        description: body.description?.trim() || null,
      },
    })

    return NextResponse.json(
      {
        success: true,
        data: project,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating project:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create project",
      },
      { status: 500 }
    )
  }
}
