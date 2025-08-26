// Analysis report service for database operations
// Handles CRUD operations for analysis reports with proper error handling
// Provides type-safe database interactions for analysis data

import { prisma } from "@/lib/prisma"
import {
  AnalysisReport,
  CreateAnalysisReportRequest,
  AnalysisReportResponse,
  AnalysisReportsResponse,
  Competitor,
  Improvement,
  CoreFeatures,
} from "@/types/analysis-report"

/**
 * Helper function to parse database JSON data to proper TypeScript types
 */
function parseAnalysisReportFromDB(dbReport: unknown): AnalysisReport {
  const report = dbReport as Record<string, unknown>
  return {
    ...report,
    competitorSnapshot: report.competitorSnapshot as Competitor[],
    improvements: report.improvements as Improvement[] | Record<string, string[]>,
    coreFeatures: report.coreFeatures as CoreFeatures | string[],
    recommendedTechStack: report.recommendedTechStack as Record<string, { suggestions: string[]; reasoning: string }>,
    pricingModel: report.pricingModel as {
      basicPlan: { price: string; features: string[] }
      proPlan: { price: string; features: string[] }
      enterprisePlan: { price: string; features: string[] }
    },
    createdAt: report.createdAt as Date,
    updatedAt: report.updatedAt as Date,
  } as AnalysisReport
}

export class AnalysisReportService {
  private static instance: AnalysisReportService

  private constructor() {}

  public static getInstance(): AnalysisReportService {
    if (!AnalysisReportService.instance) {
      AnalysisReportService.instance = new AnalysisReportService()
    }
    return AnalysisReportService.instance
  }

  /**
   * Create a new analysis report
   */
  async createAnalysisReport(
    request: CreateAnalysisReportRequest
  ): Promise<AnalysisReportResponse> {
    try {
      console.log("💾 Creating analysis report for project:", request.projectId)

      const analysisReport = await prisma.analysisReport.create({
        data: {
          userId: request.userId,
          projectId: request.projectId,
          projectName: request.projectName,
          projectDescription: request.projectDescription,
          
          // Analysis scores
          uniquenessScore: request.analysis.scores.uniqueness,
          stickinessScore: request.analysis.scores.stickiness,
          growthTrendScore: request.analysis.scores.growthTrend,
          pricingPotentialScore: request.analysis.scores.pricingPotential,
          upsellPotentialScore: request.analysis.scores.upsellPotential,
          customerPurchasingPowerScore: request.analysis.scores.customerPurchasingPower,
          
          // Analysis arrays (stored as JSON)
          improvements: JSON.parse(JSON.stringify(request.analysis.improvements)),
          coreFeatures: JSON.parse(JSON.stringify(request.analysis.coreFeatures)),
          competitorSnapshot: JSON.parse(JSON.stringify(request.analysis.competitorSnapshot)),
          recommendedTechStack: JSON.parse(JSON.stringify(request.analysis.recommendedTechStack)),
          
          // Pricing model (stored as JSON)
          pricingModel: JSON.parse(JSON.stringify(request.analysis.pricingModel)),
          
          // Metadata
          modelUsed: request.metadata.modelUsed,
          tokensUsed: request.metadata.tokensUsed,
          processingTime: request.metadata.processingTime,
        },
      })

      console.log("✅ Analysis report created successfully:", analysisReport.id)

      return {
        success: true,
        data: parseAnalysisReportFromDB(analysisReport),
      }
    } catch (error) {
      console.error("❌ Error creating analysis report:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to create analysis report",
      }
    }
  }

  /**
   * Get analysis report by ID
   */
  async getAnalysisReport(id: string): Promise<AnalysisReportResponse> {
    try {
      const analysisReport = await prisma.analysisReport.findUnique({
        where: { id },
      })

      if (!analysisReport) {
        return {
          success: false,
          error: "Analysis report not found",
        }
      }

      return {
        success: true,
        data: parseAnalysisReportFromDB(analysisReport),
      }
    } catch (error) {
      console.error("❌ Error fetching analysis report:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch analysis report",
      }
    }
  }

  /**
   * Get analysis reports by user ID
   */
  async getAnalysisReportsByUserId(userId: string): Promise<AnalysisReportsResponse> {
    try {
      const analysisReports = await prisma.analysisReport.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
      })

      return {
        success: true,
        data: analysisReports.map(report => parseAnalysisReportFromDB(report)),
      }
    } catch (error) {
      console.error("❌ Error fetching analysis reports:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch analysis reports",
      }
    }
  }

  /**
   * Get analysis report by project ID
   */
  async getAnalysisReportByProjectId(projectId: string): Promise<AnalysisReportResponse> {
    try {
      const analysisReport = await prisma.analysisReport.findFirst({
        where: { projectId },
        orderBy: { createdAt: "desc" },
      })

      if (!analysisReport) {
        return {
          success: false,
          error: "Analysis report not found for this project",
        }
      }

      return {
        success: true,
        data: parseAnalysisReportFromDB(analysisReport),
      }
    } catch (error) {
      console.error("❌ Error fetching analysis report by project:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch analysis report",
      }
    }
  }

  /**
   * Delete analysis report by ID
   */
  async deleteAnalysisReport(id: string): Promise<AnalysisReportResponse> {
    try {
      const analysisReport = await prisma.analysisReport.delete({
        where: { id },
      })

      console.log("🗑️ Analysis report deleted:", id)

      return {
        success: true,
        data: parseAnalysisReportFromDB(analysisReport),
      }
    } catch (error) {
      console.error("❌ Error deleting analysis report:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to delete analysis report",
      }
    }
  }

  /**
   * Get all analysis reports (for admin purposes)
   */
  async getAllAnalysisReports(): Promise<AnalysisReportsResponse> {
    try {
      const analysisReports = await prisma.analysisReport.findMany({
        orderBy: { createdAt: "desc" },
      })

      return {
        success: true,
        data: analysisReports.map(report => parseAnalysisReportFromDB(report)),
      }
    } catch (error) {
      console.error("❌ Error fetching all analysis reports:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch analysis reports",
      }
    }
  }
}

// Export singleton instance
export const analysisReportService = AnalysisReportService.getInstance()
