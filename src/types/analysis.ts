// TypeScript interfaces for OpenAI analysis functionality
// Defines data structures for analysis requests, reports, and responses
// Ensures type safety across the analysis pipeline

export interface ProjectAnalysisRequest {
  projectName: string
  projectDescription: string
  model?: string
}

export interface AnalysisReport {
  id: string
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
  }
  metadata: {
    modelUsed: string
    generatedAt: Date
    processingTime: number
    tokensUsed: number
  }
  status: "pending" | "completed" | "failed"
  error?: string
}

export interface AnalysisPrompt {
  system: string
  user: string
}

export interface AnalysisResponse {
  success: boolean
  data?: AnalysisReport
  error?: string
  details?: string[]
  usage?: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
}

export interface AnalysisConfig {
  model: string
  maxTokens: number
  temperature: number
  topP: number
  frequencyPenalty: number
  presencePenalty: number
}
