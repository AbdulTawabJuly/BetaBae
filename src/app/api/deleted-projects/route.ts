import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ProjectsResponse } from '@/types/project';

// GET /api/deleted-projects - Get all deleted projects
export async function GET(): Promise<NextResponse<ProjectsResponse>> {
  try {
    const deletedProjects = await prisma.deletedProject.findMany({
      orderBy: {
        deletedAt: 'desc'
      }
    });

    return NextResponse.json({
      success: true,
      data: deletedProjects
    });
  } catch (error) {
    console.error('Error fetching deleted projects:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch deleted projects'
      },
      { status: 500 }
    );
  }
}
