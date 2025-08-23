import { Project } from "@/types/project"

// Format date for display
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date
  return dateObj.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

// Truncate text for display
export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + "..."
}

// Generate a unique slug for projects
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

// Sort projects by different criteria
export function sortProjects(
  projects: Project[],
  sortBy: "name" | "createdAt" | "updatedAt" = "createdAt",
  order: "asc" | "desc" = "desc"
): Project[] {
  return [...projects].sort((a, b) => {
    let aValue: string | Date = a[sortBy]
    let bValue: string | Date = b[sortBy]

    if (sortBy === "name") {
      aValue = (aValue as string).toLowerCase()
      bValue = (bValue as string).toLowerCase()
    }

    if (order === "asc") {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })
}

// Filter projects by search term
export function filterProjects(
  projects: Project[],
  searchTerm: string
): Project[] {
  if (!searchTerm.trim()) return projects

  const term = searchTerm.toLowerCase()
  return projects.filter(
    (project) =>
      project.name.toLowerCase().includes(term) ||
      (project.description && project.description.toLowerCase().includes(term))
  )
}

// Get project statistics
export function getProjectStats(projects: Project[]) {
  return {
    total: projects.length,
    withDescription: projects.filter((p) => p.description).length,
    withoutDescription: projects.filter((p) => !p.description).length,
    createdThisWeek: projects.filter((p) => {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return new Date(p.createdAt) > weekAgo
    }).length,
  }
}
