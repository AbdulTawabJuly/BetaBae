// API client for diagrams
// Provides functions for interacting with the diagrams API
// Handles request formatting and response parsing

import { DiagramResponse, GenerateDiagramRequest } from "../validations/diagram"

/**
 * Generate a system architecture diagram
 */
export async function generateDiagram(
  data: GenerateDiagramRequest
): Promise<DiagramResponse> {
  const response = await fetch("/api/diagrams/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  return response.json()
}

/**
 * Get a diagram by project ID
 */
export async function getDiagramByProjectId(
  projectId: string
): Promise<DiagramResponse> {
  const response = await fetch(`/api/diagrams/project/${projectId}`)
  return response.json()
}

/**
 * Delete a diagram by project ID
 */
export async function deleteDiagram(
  projectId: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  const response = await fetch(`/api/diagrams/project/${projectId}`, {
    method: "DELETE",
  })
  return response.json()
}

/**
 * Get all diagrams for a user
 */
export async function getUserDiagrams(
  userId: string
): Promise<{ success: boolean; data?: any[]; error?: string }> {
  const response = await fetch(`/api/diagrams?userId=${userId}`)
  return response.json()
}
