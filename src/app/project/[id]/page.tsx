"use client"

import React, { useEffect, useState } from "react"
import { useParams } from "next/navigation"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import GlowText from "@/components/ui/glow-text"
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
import { getTechStackItems } from "@/constants/tech-stack"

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
        {project?.analysisReport?.recommendedTechStack &&
          project.analysisReport.recommendedTechStack.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-6">
                <GlowText glowColor="teal" intensity="medium">
                  Recommended Tech Stack
                </GlowText>
              </h3>

              {/* Group tech stack by category */}
              {(() => {
                const techItems = getTechStackItems(
                  project.analysisReport.recommendedTechStack
                )
                const groupedTech = techItems.reduce((acc, tech) => {
                  if (!acc[tech.category]) {
                    acc[tech.category] = []
                  }
                  acc[tech.category].push(tech)
                  return acc
                }, {} as Record<string, typeof techItems>)

                return Object.entries(groupedTech).map(([category, items]) => (
                  <div key={category} className="mb-6">
                    <h4 className="text-lg font-semibold mb-4 text-muted-foreground/80 border-b border-border/50 pb-2">
                      {category}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {items.map((tech, index) => {
                        const Icon = tech.icon
                        return (
                          <Card
                            key={`${category}-${index}`}
                            className="relative overflow-hidden border border-border/30 bg-card/60 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 group hover:scale-[1.02] cursor-pointer"
                          >
                            <CardContent className="p-5">
                              <div className="flex items-start gap-4">
                                {/* Icon with glow */}
                                <div className="relative">
                                  <div
                                    className={`p-3 rounded-lg bg-gradient-to-br ${
                                      tech.color === "purple"
                                        ? "from-purple-500/20 to-purple-600/20 border border-purple-500/30"
                                        : tech.color === "indigo"
                                        ? "from-indigo-500/20 to-indigo-600/20 border border-indigo-500/30"
                                        : tech.color === "teal"
                                        ? "from-teal-500/20 to-teal-600/20 border border-teal-500/30"
                                        : tech.color === "emerald"
                                        ? "from-emerald-500/20 to-emerald-600/20 border border-emerald-500/30"
                                        : tech.color === "blue"
                                        ? "from-blue-500/20 to-blue-600/20 border border-blue-500/30"
                                        : "from-red-500/20 to-red-600/20 border border-red-500/30"
                                    } group-hover:scale-110 transition-transform duration-300`}
                                  >
                                    <Icon
                                      className={`h-5 w-5 ${
                                        tech.color === "purple"
                                          ? "text-purple-400"
                                          : tech.color === "indigo"
                                          ? "text-indigo-400"
                                          : tech.color === "teal"
                                          ? "text-teal-400"
                                          : tech.color === "emerald"
                                          ? "text-emerald-400"
                                          : tech.color === "blue"
                                          ? "text-blue-400"
                                          : "text-red-400"
                                      }`}
                                    />
                                  </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                  <h5 className="font-medium text-sm text-white mb-1 group-hover:text-white/90 transition-colors">
                                    {tech.name}
                                  </h5>
                                  <p className="text-xs text-muted-foreground/60 leading-relaxed">
                                    {tech.category === "Frontend" &&
                                      "User interface and client-side technologies"}
                                    {tech.category === "Backend" &&
                                      "Server-side logic and API development"}
                                    {tech.category === "Database" &&
                                      "Data storage and management solutions"}
                                    {tech.category === "Cloud" &&
                                      "Cloud infrastructure and deployment platforms"}
                                    {tech.category === "DevOps" &&
                                      "Development operations and automation tools"}
                                    {tech.category === "Language" &&
                                      "Programming languages and frameworks"}
                                    {tech.category === "Styling" &&
                                      "CSS frameworks and design systems"}
                                    {tech.category === "AI/ML" &&
                                      "Artificial intelligence and machine learning tools"}
                                    {tech.category === "Security" &&
                                      "Authentication and security solutions"}
                                    {tech.category === "Analytics" &&
                                      "Data tracking and user analytics tools"}
                                    {tech.category === "Integrations" &&
                                      "Third-party service connections and workflows"}
                                    {tech.category === "Other" &&
                                      "Additional tools and technologies"}
                                  </p>
                                </div>
                              </div>

                              {/* Subtle hover glow */}
                              <div
                                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-lg ${
                                  tech.color === "purple"
                                    ? "bg-gradient-to-r from-purple-500/5 to-purple-600/5"
                                    : tech.color === "indigo"
                                    ? "bg-gradient-to-r from-indigo-500/5 to-indigo-600/5"
                                    : tech.color === "teal"
                                    ? "bg-gradient-to-r from-teal-500/5 to-teal-600/5"
                                    : tech.color === "emerald"
                                    ? "bg-gradient-to-r from-emerald-500/5 to-emerald-600/5"
                                    : tech.color === "blue"
                                    ? "bg-gradient-to-r from-blue-500/5 to-blue-600/5"
                                    : "bg-gradient-to-r from-red-500/5 to-red-600/5"
                                }`}
                              />
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </div>
                ))
              })()}
            </div>
          )}
      </div>
    </div>
  )
}
