"use client"

import React, { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import ProjectNavbar from "@/components/global/Navbar/project-navbar"
import ProjectLoading from "@/components/global/ProjectDetails/project-loading"
import ProjectError from "@/components/global/ProjectDetails/project-error"
import ProjectHeader from "@/components/global/ProjectDetails/project-header"
import ProjectDescription from "@/components/global/ProjectDetails/project-description"
import OverallScore from "@/components/global/ProjectDetails/overall-score"
import ValidationAspectsGrid from "@/components/global/ProjectDetails/validation-aspects-grid"
import { getProject } from "@/lib/api/projects"
import { getAnalysisReportByProjectId } from "@/lib/api/analysis"
import { ProjectWithAnalysis } from "@/types/project"
import { getValidationAspects } from "@/constants/validation-aspects"
import { calculateAverageScore } from "@/lib/utils/analysis"
import { transformStringImprovementsToStructured } from "@/lib/utils/analysis"
import TechStackSection from "@/components/global/ProjectDetails/tech-stack-section"
import ImprovementsSection from "@/components/global/ProjectDetails/improvements-section"
import CoreFeaturesSection from "@/components/global/ProjectDetails/core-features-section"
import PricingModelSection from "@/components/global/ProjectDetails/pricing-model-section"
import { Improvement } from "@/types/analysis-report"

export default function ProjectDetailPage() {
  const params = useParams()
  const [project, setProject] = useState<ProjectWithAnalysis | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const projectId = params.id as string

  useEffect(() => {
    const fetchProjectWithAnalysis = async () => {
      try {
        // Fetch project and analysis report in parallel
        const [projectResponse, analysisResponse] = await Promise.all([
          getProject(projectId),
          getAnalysisReportByProjectId(projectId),
        ])

        if (projectResponse.success && projectResponse.data) {
          const projectWithAnalysis: ProjectWithAnalysis = {
            ...projectResponse.data,
            analysisReport: analysisResponse.success
              ? analysisResponse.data
              : undefined,
          }
          setProject(projectWithAnalysis)

          // Console log pricing model data
          if (projectWithAnalysis.analysisReport?.pricingModel) {
            console.log(
              "💰 Pricing Model:",
              projectWithAnalysis.analysisReport.pricingModel
            )
            console.log(
              "🔍 Pricing Model Keys:",
              Object.keys(projectWithAnalysis.analysisReport.pricingModel)
            )

            if (
              projectWithAnalysis.analysisReport.pricingModel.operationalCosts
            ) {
              console.log(
                "🏭 Operational Costs:",
                projectWithAnalysis.analysisReport.pricingModel.operationalCosts
              )
            } else {
              console.log("⚠️ No operational costs found in pricing model")
            }

            console.log(
              "📋 Basic Plan:",
              projectWithAnalysis.analysisReport.pricingModel.basicPlan
            )
            console.log(
              "🚀 Pro Plan:",
              projectWithAnalysis.analysisReport.pricingModel.proPlan
            )
            console.log(
              "🏢 Enterprise Plan:",
              projectWithAnalysis.analysisReport.pricingModel.enterprisePlan
            )
          } else {
            console.log("⚠️ No pricing model found for this project")
          }
        } else {
          setError(projectResponse.error || "Failed to fetch project")
        }
      } catch (error) {
        setError("An error occurred while fetching the project")
        console.error("Error fetching project:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (projectId) {
      fetchProjectWithAnalysis()
    }
  }, [projectId])

  const validationAspects = getValidationAspects(project?.analysisReport)
  const averageScore = calculateAverageScore(
    validationAspects.map((aspect) => aspect.score)
  )

  if (isLoading) {
    return <ProjectLoading />
  }

  if (error || !project) {
    return <ProjectError error={error} />
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <MysticBackground />
      <FloatingParticles />

      {/* Navbar */}
      <ProjectNavbar projectId={projectId} />

      {/* Main Content */}
      <div className="w-full flex-1 p-6 flex flex-col">
        {/* Header */}
        <ProjectHeader project={project!} />

        {/* Project Description */}
        <ProjectDescription project={project!} />

        {/* Overall Score */}
        <OverallScore averageScore={averageScore} />

        {/* Spacing */}
        <div className="h-8" />

        {/* Validation Aspects Grid */}
        <ValidationAspectsGrid validationAspects={validationAspects} />

        {/* Spacing */}
        <div className="h-8" />

        {/* Improvements Section */}
        <ImprovementsSection
          improvements={(() => {
            const rawImprovements = project?.analysisReport?.improvements
            if (rawImprovements) {
              // Check if improvements are already structured objects
              if (
                Array.isArray(rawImprovements) &&
                rawImprovements.length > 0
              ) {
                if (
                  typeof rawImprovements[0] === "object" &&
                  rawImprovements[0] !== null &&
                  "title" in rawImprovements[0]
                ) {
                  return rawImprovements as Improvement[]
                } else {
                  // Transform string improvements to structured objects
                  const stringImprovements = rawImprovements.filter(
                    (item) => typeof item === "string"
                  ) as string[]
                  const transformed =
                    transformStringImprovementsToStructured(stringImprovements)
                  return transformed
                }
              } else if (
                typeof rawImprovements === "object" &&
                !Array.isArray(rawImprovements)
              ) {
                // Handle the new object structure from AI
                return transformStringImprovementsToStructured(rawImprovements)
              }
            }
            return []
          })()}
        />

        {/* Spacing */}
        <div className="h-8" />

        {/* Core Features Section */}
        <CoreFeaturesSection
          coreFeatures={project?.analysisReport?.coreFeatures}
        />

        {/* Spacing */}
        <div className="h-8" />

        {/* Recommended Tech Stack */}
        <TechStackSection
          recommendedTechStack={project?.analysisReport?.recommendedTechStack}
        />

        {/* Spacing */}
        <div className="h-8" />

        {/* Pricing Model Section */}
        <PricingModelSection
          pricingModel={project?.analysisReport?.pricingModel}
        />
      </div>
    </div>
  )
}
