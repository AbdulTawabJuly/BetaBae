// Utility functions for working with MVP features
import { analysisReportService } from "@/lib/services/analysis-report-service"
import { getMvpFeatures as getMvpFeaturesAPI } from "@/lib/api/projects"
import { CoreFeature } from "@/types/analysis-report"

/**
 * Get MVP features for a project (server-side)
 * Use this in server components or API routes
 */
export async function getMvpFeaturesServer(projectId: string) {
  return await analysisReportService.getMvpFeatures(projectId)
}

/**
 * Get MVP features for a project (client-side)
 * Use this in client components
 */
export async function getMvpFeaturesClient(projectId: string) {
  console.log("Getting MVP features for project:", projectId)
  return await getMvpFeaturesAPI(projectId)
}

/**
 * Format MVP features for display
 */
export function formatMvpFeatures(features: CoreFeature[]): string[] {
  return features.map(feature => {
    if (feature.description) {
      return `${feature.name}: ${feature.description}`
    }
    return feature.name
  })
}

/**
 * Get MVP features count
 */
export function getMvpFeaturesCount(features: CoreFeature[]): number {
  return features.length
}

/**
 * Check if project has MVP features
 */
export function hasMvpFeatures(features: CoreFeature[]): boolean {
  return features.length > 0
}
