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
import TechStackSection from "@/components/global/ProjectDetails/tech-stack-section"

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

          if (projectWithAnalysis.analysisReport) {
            console.log(
              "💡 Improvements:",
              projectWithAnalysis.analysisReport.improvements
            )
            console.log(
              "⚡ Core Features:",
              projectWithAnalysis.analysisReport.coreFeatures
            )
            console.log(
              "🛠️ Tech Stack:",
              projectWithAnalysis.analysisReport.recommendedTechStack
            )
            console.log(
              "💰 Pricing Model:",
              projectWithAnalysis.analysisReport.pricingModel
            )
          } else {
            console.log("⚠️ No analysis report found for this project")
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

        {/* Validation Aspects Grid */}
        <ValidationAspectsGrid validationAspects={validationAspects} />

        {/* Recommended Tech Stack */}
        <TechStackSection
          recommendedTechStack={project?.analysisReport?.recommendedTechStack}
        />
      </div>
    </div>
  )
}
