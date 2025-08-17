import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ProjectResponse } from '@/types/project';

// GET /api/projects/[id] - Get a single project
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ProjectResponse>> {
  try {
    const { id } = await params;
    const project = await prisma.project.findUnique({
      where: {
        id
      }
    });

    if (!project) {
      return NextResponse.json(
        {
          success: false,
          error: 'Project not found'
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch project'
      },
      { status: 500 }
    );
  }
}

// DELETE /api/projects/[id] - Soft delete a project (move to deleted_projects)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ProjectResponse>> {
  try {
    const { id } = await params;
    
    // Check if project exists
    const existingProject = await prisma.project.findUnique({
      where: {
        id
      }
    });

    if (!existingProject) {
      return NextResponse.json(
        {
          success: false,
          error: 'Project not found'
        },
        { status: 404 }
      );
    }

    // Create a record in deleted_projects table
    await prisma.deletedProject.create({
      data: {
        id: existingProject.id,
        name: existingProject.name,
        description: existingProject.description,
        createdAt: existingProject.createdAt,
        updatedAt: existingProject.updatedAt,
        deletedAt: new Date()
      }
    });

    // Delete the project from projects table
    await prisma.project.delete({
      where: {
        id
      }
    });

    return NextResponse.json({
      success: true,
      data: existingProject
    });
  } catch (error) {
    console.error('Error soft deleting project:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete project'
      },
      { status: 500 }
    );
  }
}
