"use client"

import React, { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Calendar, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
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
import { getProject } from "@/lib/api/projects"
import { getAnalysisReportByProjectId } from "@/lib/api/analysis"
import { ProjectWithAnalysis } from "@/types/project"
import { getProjectIcon } from "@/constants/projects"
import { getValidationAspects } from "@/constants/validation-aspects"
import { calculateAverageScore } from "@/lib/utils/analysis"
import { getTechStackItems } from "@/constants/tech-stack"

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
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
    return (
      <div className="min-h-screen relative overflow-hidden">
        <MysticBackground />
        <FloatingParticles />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center z-10">
            <div className="relative mb-6 flex justify-center items-center">
              <div className="relative w-20 h-20 rounded-full border-4 border-purple-500/30 border-t-purple-400 animate-spin"></div>
            </div>
            <div className="space-y-2">
              <p className="text-xl font-semibold text-white">
                <GlowText glowColor="purple" intensity="medium">
                  Loading Project
                </GlowText>
              </p>
              <p className="text-muted-foreground/70 text-sm">
                Gathering mystical insights...
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <MysticBackground />
        <FloatingParticles />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center z-10 max-w-md mx-auto p-8">
            <div className="relative mb-8">
              {/* Glow effect behind icon */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 blur-2xl animate-pulse"></div>
              <div className="relative">
                <FileText className="h-24 w-24 mx-auto text-purple-400/60" />
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-3xl font-bold">
                <GlowText glowColor="purple" intensity="medium">
                  Project Not Found
                </GlowText>
              </h3>
              <p className="text-muted-foreground/80 text-lg leading-relaxed">
                {error ||
                  "The mystical project you seek has vanished into the digital ether."}
              </p>
            </div>

            <Button
              onClick={() => router.push("/home")}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-3 text-lg font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 transform hover:scale-105"
            >
              Return to Projects
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const IconComponent = getProjectIcon(project!.id)
  return (
    <div className="min-h-screen relative overflow-hidden">
      <MysticBackground />
      <FloatingParticles />

      {/* Navbar */}
      <ProjectNavbar projectId={projectId} />

      {/* Main Content */}
      <div className="w-full flex-1 p-6 flex flex-col">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start gap-6">
            <div className="p-4 rounded-full bg-gradient-to-br from-mystic-purple/20 to-mystic-indigo/20">
              <IconComponent className="h-12 w-12 text-mystic-purple" />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">
                <GlowText glowColor="purple" intensity="medium">
                  {project!.name}
                </GlowText>
              </h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>
                    Created {new Date(project!.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span>
                    Last updated{" "}
                    {new Date(project!.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Description */}
        <Card className="mb-8 border-2 border-border/50 bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl">
              <GlowText glowColor="indigo" intensity="low">
                Project Description
              </GlowText>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed text-2xl">
              {project!.description ||
                "No description available for this project."}
            </p>
          </CardContent>
        </Card>

        {/* Overall Score */}
        <Card className="mb-8 border-2 border-border/50 bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl">
              <GlowText glowColor="emerald" intensity="low">
                Overall Validation Score
              </GlowText>
            </CardTitle>
            <CardDescription>
              AI-powered analysis across six critical dimensions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-6xl font-bold mb-4">
                <GlowText glowColor="emerald" intensity="high">
                  {averageScore.toFixed(1)}
                </GlowText>
              </div>
              <p className="text-muted-foreground">out of 10.0</p>
            </div>
          </CardContent>
        </Card>

        {/* Validation Aspects Grid */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-6">
            <GlowText glowColor="purple" intensity="medium">
              Detailed Analysis
            </GlowText>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {validationAspects.map((aspect, index) => {
              const Icon = aspect.icon
              return (
                <Card
                  key={index}
                  className="relative overflow-hidden border-2 border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/95 transition-all duration-500 ease-out group hover:scale-105 cursor-pointer transform-gpu hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:border-purple-500/80"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-3 rounded-lg bg-gradient-to-br ${
                            aspect.color === "purple"
                              ? "from-mystic-purple to-mystic-indigo"
                              : aspect.color === "indigo"
                              ? "from-mystic-indigo to-mystic-blue"
                              : aspect.color === "teal"
                              ? "from-mystic-teal to-mystic-emerald"
                              : aspect.color === "emerald"
                              ? "from-mystic-emerald to-mystic-teal"
                              : "from-mystic-blue to-mystic-indigo"
                          } group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">
                            <GlowText glowColor={aspect.color} intensity="low">
                              {aspect.title}
                            </GlowText>
                          </CardTitle>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">
                          <GlowText glowColor={aspect.color} intensity="medium">
                            {aspect.score}
                          </GlowText>
                        </div>
                        <div className="text-xs text-muted-foreground">/10</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-muted-foreground">
                      {aspect.description}
                    </CardDescription>
                  </CardContent>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-mystic-purple/10 to-mystic-indigo/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </Card>
              )
            })}
          </div>
        </div>

        {/* Recommended Tech Stack */}
        {project?.analysisReport?.recommendedTechStack && project.analysisReport.recommendedTechStack.length > 0 && (
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6">
              <GlowText glowColor="teal" intensity="medium">
                Recommended Tech Stack
              </GlowText>
            </h3>
            
            {/* Group tech stack by category */}
            {(() => {
              const techItems = getTechStackItems(project.analysisReport.recommendedTechStack)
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
                                <div className={`p-3 rounded-lg bg-gradient-to-br ${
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
                                } group-hover:scale-110 transition-transform duration-300`}>
                                  <Icon className={`h-5 w-5 ${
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
                                  }`} />
                                </div>
                              </div>
                              
                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <h5 className="font-medium text-sm text-white mb-1 group-hover:text-white/90 transition-colors">
                                  {tech.name}
                                </h5>
                                <p className="text-xs text-muted-foreground/60 leading-relaxed">
                                  {tech.category === "Frontend" && "User interface and client-side technologies"}
                                  {tech.category === "Backend" && "Server-side logic and API development"}
                                  {tech.category === "Database" && "Data storage and management solutions"}
                                  {tech.category === "Cloud" && "Cloud infrastructure and deployment platforms"}
                                  {tech.category === "DevOps" && "Development operations and automation tools"}
                                  {tech.category === "Language" && "Programming languages and frameworks"}
                                  {tech.category === "Styling" && "CSS frameworks and design systems"}
                                  {tech.category === "AI/ML" && "Artificial intelligence and machine learning tools"}
                                  {tech.category === "Security" && "Authentication and security solutions"}
                                  {tech.category === "Analytics" && "Data tracking and user analytics tools"}
                                  {tech.category === "Integrations" && "Third-party service connections and workflows"}
                                  {tech.category === "Other" && "Additional tools and technologies"}
                                </p>
                              </div>
                            </div>
                            
                            {/* Subtle hover glow */}
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-lg ${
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
                            }`} />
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
