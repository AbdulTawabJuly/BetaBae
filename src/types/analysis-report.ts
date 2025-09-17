// TypeScript types for AnalysisReport database model
// Provides type safety for analysis report data storage and retrieval
// Matches the Prisma schema structure

export interface Improvement {
  id: string
  title: string
  description: string
  category:
    | "feature"
    | "technical"
    | "business"
    | "user-experience"
    | "marketing"
    | "monetization"
  priority: "low" | "medium" | "high" | "critical"
  impact: "low" | "medium" | "high"
  effort: "low" | "medium" | "high"
  estimatedTime?: string
  cost?: string
  reasoning: string
}

export interface Competitor {
  name: string
  description: string
  strengths: string[]
  weaknesses: string[]
  pricing: string
}

export interface CoreFeature {
  name: string
  description: string
  implementation: string
}

export interface CoreFeatures {
  mvpEssentials: CoreFeature[]
  competitiveAdvantages: CoreFeature[]
  userRetention: CoreFeature[]
}

export interface TechStackItem {
  suggestions: string[]
  reasoning: string
}

export interface RecommendedTechStack {
  [category: string]: TechStackItem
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
  recommendedTechStack: RecommendedTechStack

  // Pricing model
  pricingModel: {
    basicPlan: {
      price: string
      features: string[]
    }
    proPlan: {
      price: string
      features: string[]
    }
    enterprisePlan: {
      price: string
      features: string[]
    }
  }

  // Metadata
  modelUsed: string
  tokensUsed: number
  processingTime: number

  createdAt: Date
  updatedAt: Date
}

export interface CreateAnalysisReportRequest {
  userId: string
  projectId: string
  projectName: string
  projectDescription: string
  analysis: {
    scores: {
      uniqueness: string
      stickiness: string
      growthTrend: string
      pricingPotential: string
      upsellPotential: string
      customerPurchasingPower: string
    }
    improvements: Improvement[]
    coreFeatures: string[]
    competitorSnapshot: Competitor[]
    recommendedTechStack: RecommendedTechStack
    pricingModel: {
      basicPlan: { price: string; features: string[] }
      proPlan: { price: string; features: string[] }
      enterprisePlan: { price: string; features: string[] }
    }
  }
  metadata: {
    modelUsed: string
    tokensUsed: number
    processingTime: number
  }
}

// MVP Features Response Types
export interface MvpFeaturesResponse {
  success: boolean
  data?: CoreFeature[]
  error?: string
}

export interface AnalysisReportResponse {
  success: boolean
  data?: AnalysisReport
  error?: string
}

export interface AnalysisReportsResponse {
  success: boolean
  data?: AnalysisReport[]
  error?: string
}
