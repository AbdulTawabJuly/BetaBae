import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { ProjectResponse } from "@/types/project"

// POST /api/deleted-projects/[id]/restore - Restore a deleted project
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ProjectResponse>> {
  try {
    const { id } = await params

    // Check if deleted project exists
    const existingDeletedProject = await prisma.deletedProject.findUnique({
      where: {
        id,
      },
    })

    if (!existingDeletedProject) {
      return NextResponse.json(
        {
          success: false,
          error: "Deleted project not found",
        },
        { status: 404 }
      )
    }

    // Create the project back in the projects table
    const restoredProject = await prisma.project.create({
      data: {
        id: existingDeletedProject.id,
        name: existingDeletedProject.name,
        description: existingDeletedProject.description,
        createdAt: existingDeletedProject.createdAt,
        updatedAt: new Date(), // Update the updatedAt timestamp
      },
    })

    // Delete the project from deleted_projects table
    await prisma.deletedProject.delete({
      where: {
        id,
      },
    })

    return NextResponse.json(
      {
        success: true,
        data: restoredProject,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error restoring project:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to restore project",
      },
      { status: 500 }
    )
  }
}
