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
  recommendedTechStack: Record<
    string,
    { suggestions: string[]; reasoning: string }
  >

  // Pricing model
  pricingModel: {
    operationalCosts: {
      hosting?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      database?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      apis?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      cdn?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      authentication?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      email?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      monitoring?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      backup?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      support?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      compliance?: {
        service: string
        monthlyCost: string
        reasoning: string
      }
      totalMonthlyCost: string
      costPerUser: string
    }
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
    recommendedTechStack: Record<
      string,
      { suggestions: string[]; reasoning: string }
    >
    pricingModel: {
      operationalCosts: {
        hosting?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        database?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        apis?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        cdn?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        authentication?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        email?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        monitoring?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        backup?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        support?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        compliance?: {
          service: string
          monthlyCost: string
          reasoning: string
        }
        totalMonthlyCost: string
        costPerUser: string
      }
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
