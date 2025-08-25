import { Improvement, CoreFeatures, Competitor } from "./analysis-report"

export interface Project {
  id: string
  name: string
  description: string | null
  createdAt: Date
  updatedAt: Date
}

export interface PricingPlan {
  price: string
  features: string[]
}

export interface PricingModel {
  basicPlan: PricingPlan
  proPlan: PricingPlan
  enterprisePlan: PricingPlan
}

export interface AnalysisReport {
  id: string
  userId: string
  projectId: string
  projectName: string
  projectDescription: string

  // Analysis scores
  uniquenessScore: string
  stickinessScore: string
  growthTrendScore: string
  pricingPotentialScore: string
  upsellPotentialScore: string
  customerPurchasingPowerScore: string

  // Analysis arrays
  improvements: Improvement[] | Record<string, string[]>
  coreFeatures: CoreFeatures | string[]
  competitorSnapshot: Competitor[]
  recommendedTechStack: Record<string, { suggestions: string[]; reasoning: string }>

  // Pricing model
  pricingModel: PricingModel

  // Metadata
  modelUsed: string
  tokensUsed: number
  processingTime: number

  createdAt: Date
  updatedAt: Date
}

export interface ProjectWithAnalysis extends Project {
  analysisReport?: AnalysisReport
}

export interface DeletedProject {
  id: string
  name: string
  description: string | null
  createdAt: Date
  updatedAt: Date
  deletedAt: Date
}

export interface CreateProjectRequest {
  name: string
  description?: string
}

export interface ProjectResponse {
  success: boolean
  data?: Project
  error?: string
}

export interface ProjectWithAnalysisResponse {
  success: boolean
  data?: ProjectWithAnalysis
  error?: string
}

export interface ProjectsResponse {
  success: boolean
  data?: Project[]
  error?: string
}

export interface ProjectsWithAnalysisResponse {
  success: boolean
  data?: ProjectWithAnalysis[]
  error?: string
}
