import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ProjectResponse } from '@/types/project';

// DELETE /api/deleted-projects/[id] - Permanently delete a project from deleted_projects
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ProjectResponse>> {
  try {
    const { id } = await params;
    
    // Check if deleted project exists
    const existingDeletedProject = await prisma.deletedProject.findUnique({
      where: {
        id
      }
    });

    if (!existingDeletedProject) {
      return NextResponse.json(
        {
          success: false,
          error: 'Deleted project not found'
        },
        { status: 404 }
      );
    }

    // Permanently delete the project from deleted_projects table
    await prisma.deletedProject.delete({
      where: {
        id
      }
    });

    return NextResponse.json({
      success: true,
      data: existingDeletedProject
    });
  } catch (error) {
    console.error('Error permanently deleting project:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to permanently delete project'
      },
      { status: 500 }
    );
  }
}
