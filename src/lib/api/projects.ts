import {
  CreateProjectRequest,
  ProjectResponse,
  ProjectsResponse,
  DeletedProject,
} from "@/types/project"
import { MvpFeaturesResponse } from "@/types/analysis-report"

const API_BASE_URL = "/api/projects"

// Get all projects
export async function getProjects(): Promise<ProjectsResponse> {
  try {
    const response = await fetch(API_BASE_URL)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch projects")
    }

    return data
  } catch (error) {
    console.error("Error fetching projects:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to fetch projects",
    }
  }
}

// Get a single project
export async function getProject(id: string): Promise<ProjectResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch project")
    }

    return data
  } catch (error) {
    console.error("Error fetching project:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch project",
    }
  }
}

// Create a new project
export async function createProject(
  projectData: CreateProjectRequest
): Promise<ProjectResponse> {
  try {
    const response = await fetch(API_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(projectData),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to create project")
    }

    return data
  } catch (error) {
    console.error("Error creating project:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to create project",
    }
  }
}

// Get MVP features for a project
export async function getMvpFeatures(projectId: string): Promise<MvpFeaturesResponse> {
  console.log("Fetching MVP features for project:", projectId)
  try {
    const response = await fetch(`${API_BASE_URL}/${projectId}/mvp-features`)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch MVP features")
    }

    return data
  } catch (error) {
    console.error("Error fetching MVP features:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch MVP features",
    }
  }
}

// Soft delete a project (move to deleted_projects)
export async function deleteProject(id: string): Promise<ProjectResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "DELETE",
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to delete project")
    }

    return data
  } catch (error) {
    console.error("Error deleting project:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to delete project",
    }
  }
}

// Get all deleted projects
export async function getDeletedProjects(): Promise<{
  success: boolean
  data?: DeletedProject[]
  error?: string
}> {
  try {
    const response = await fetch("/api/deleted-projects")
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch deleted projects")
    }

    return data
  } catch (error) {
    console.error("Error fetching deleted projects:", error)
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to fetch deleted projects",
    }
  }
}

// Permanently delete a project from deleted_projects
export async function permanentlyDeleteProject(
  id: string
): Promise<ProjectResponse> {
  try {
    const response = await fetch(`/api/deleted-projects/${id}`, {
      method: "DELETE",
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to permanently delete project")
    }

    return data
  } catch (error) {
    console.error("Error permanently deleting project:", error)
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to permanently delete project",
    }
  }
}

// Restore a deleted project
export async function restoreProject(id: string): Promise<ProjectResponse> {
  try {
    const response = await fetch(`/api/deleted-projects/${id}/restore`, {
      method: "POST",
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Failed to restore project")
    }

    return data
  } catch (error) {
    console.error("Error restoring project:", error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to restore project",
    }
  }
}
