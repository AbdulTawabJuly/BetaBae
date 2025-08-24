// TypeScript types for AnalysisReport database model
// Provides type safety for analysis report data storage and retrieval
// Matches the Prisma schema structure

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
  improvements: string[]
  coreFeatures: string[]
  recommendedTechStack: Record<string, { suggestions: string[]; reasoning: string }>
  
  // Pricing model
  pricingModel: {
    basicPlan: {
      name: string
      price: string
      features: string[]
    }
    proPlan: {
      name: string
      price: string
      features: string[]
    }
    enterprisePlan: {
      name: string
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
    improvements: string[]
    coreFeatures: string[]
    recommendedTechStack: Record<string, { suggestions: string[]; reasoning: string }>
    pricingModel: {
      basicPlan: { name: string; price: string; features: string[] }
      proPlan: { name: string; price: string; features: string[] }
      enterprisePlan: { name: string; price: string; features: string[] }
    }
  }
  metadata: {
    modelUsed: string
    tokensUsed: number
    processingTime: number
  }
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
