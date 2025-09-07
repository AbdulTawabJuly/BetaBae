// Diagram service for database operations
// Handles CRUD operations for system architecture diagrams
// Provides a consistent interface for diagram management

import { prisma } from "@/lib/prisma"

export class DiagramDatabaseService {
  /**
   * Create a new diagram or update an existing one
   */
  async createOrUpdateDiagram(
    userId: string,
    projectId: string,
    systemArchitecture: any
  ) {
    try {
      // Check if a diagram already exists for this project
      const existingDiagram = await prisma.diagram.findFirst({
        where: {
          projectId,
          userId,
        },
      })

      if (existingDiagram) {
        // Update existing diagram
        return await prisma.diagram.update({
          where: {
            id: existingDiagram.id,
          },
          data: {
            systemArchitecture,
            updatedAt: new Date(),
          },
        })
      } else {
        // Create new diagram
        return await prisma.diagram.create({
          data: {
            userId,
            projectId,
            systemArchitecture,
          },
        })
      }
    } catch (error) {
      console.error("Error creating/updating diagram:", error)
      throw error
    }
  }

  /**
   * Get a diagram by project ID
   */
  async getDiagramByProjectId(projectId: string) {
    try {
      return await prisma.diagram.findFirst({
        where: {
          projectId,
        },
      })
    } catch (error) {
      console.error("Error getting diagram by project ID:", error)
      throw error
    }
  }

  /**
   * Delete a diagram by ID
   */
  async deleteDiagram(id: string) {
    try {
      return await prisma.diagram.delete({
        where: {
          id,
        },
      })
    } catch (error) {
      console.error("Error deleting diagram:", error)
      throw error
    }
  }

  /**
   * Get all diagrams for a user
   */
  async getUserDiagrams(userId: string) {
    try {
      return await prisma.diagram.findMany({
        where: {
          userId,
        },
        orderBy: {
          updatedAt: "desc",
        },
      })
    } catch (error) {
      console.error("Error getting user diagrams:", error)
      throw error
    }
  }
}

// Export singleton instance
export const diagramDatabaseService = new DiagramDatabaseService()
