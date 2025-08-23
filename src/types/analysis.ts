// TypeScript interfaces for OpenAI analysis functionality
// Defines data structures for analysis requests, reports, and responses
// Ensures type safety across the analysis pipeline

export interface ProjectAnalysisRequest {
  projectName: string;
  projectDescription: string;
  model?: string;
  additionalContext?: string;
}

export interface AnalysisReport {
  id: string;
  projectId: string;
  projectName: string;
  projectDescription: string;
  analysis: {
    summary: string;
    keyInsights: string[];
    recommendations: string[];
    marketAnalysis: string;
    technicalAssessment: string;
    riskFactors: string[];
    opportunities: string[];
  };
  metadata: {
    modelUsed: string;
    generatedAt: Date;
    processingTime: number;
    tokensUsed: number;
  };
  status: 'pending' | 'completed' | 'failed';
  error?: string;
}

export interface AnalysisPrompt {
  system: string;
  user: string;
}

export interface AnalysisResponse {
  success: boolean;
  data?: AnalysisReport;
  error?: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface AnalysisConfig {
  model: string;
  maxTokens: number;
  temperature: number;
  topP: number;
  frequencyPenalty: number;
  presencePenalty: number;
}
