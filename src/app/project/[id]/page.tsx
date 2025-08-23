"use client"

import React, { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import {
  Calendar,
  FileText,
  Sparkles,
  Zap,
  TrendingUp,
  DollarSign,
  Users,
  Rocket,
} from "lucide-react"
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
import MysticalLogo from "@/components/ui/mystical-logo"
import GlowText from "@/components/ui/glow-text"
import { getProject } from "@/lib/api/projects"
import { getAnalysisReportByProjectId } from "@/lib/api/analysis"
import { ProjectWithAnalysis } from "@/types/project"
import { getProjectIcon } from "@/constants/projects"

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
          getAnalysisReportByProjectId(projectId)
        ])

        if (projectResponse.success && projectResponse.data) {
          const projectWithAnalysis: ProjectWithAnalysis = {
            ...projectResponse.data,
            analysisReport: analysisResponse.success ? analysisResponse.data : undefined
          }
          
          setProject(projectWithAnalysis)
          
          if (projectWithAnalysis.analysisReport) {
            console.log("💡 Improvements:", projectWithAnalysis.analysisReport.improvements)
            console.log("⚡ Core Features:", projectWithAnalysis.analysisReport.coreFeatures)
            console.log("🛠️ Tech Stack:", projectWithAnalysis.analysisReport.recommendedTechStack)
            console.log("💰 Pricing Model:", projectWithAnalysis.analysisReport.pricingModel)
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

  const parseScore = (scoreString: string) => {
    const match = scoreString.match(/^(\d+)\/10:/)
    return match ? parseInt(match[1]) : 0
  }

  const parseDescription = (scoreString: string) => {
    const colonIndex = scoreString.indexOf(':')
    return colonIndex !== -1 ? scoreString.substring(colonIndex + 1).trim() : scoreString
  }

  const validationAspects = [
    {
      icon: Sparkles,
      title: "Uniqueness",
      description: project?.analysisReport ? parseDescription(project.analysisReport.uniquenessScore) : "Stand out in crowded markets",
      score: project?.analysisReport ? parseScore(project.analysisReport.uniquenessScore) : 0,
      color: "purple" as const,
    },
    {
      icon: Zap,
      title: "Stickiness",
      description: project?.analysisReport ? parseDescription(project.analysisReport.stickinessScore) : "Long-term user retention",
      score: project?.analysisReport ? parseScore(project.analysisReport.stickinessScore) : 0,
      color: "indigo" as const,
    },
    {
      icon: TrendingUp,
      title: "Growth Trends",
      description: project?.analysisReport ? parseDescription(project.analysisReport.growthTrendScore) : "Ride emerging waves",
      score: project?.analysisReport ? parseScore(project.analysisReport.growthTrendScore) : 0,
      color: "teal" as const,
    },
    {
      icon: DollarSign,
      title: "Pricing Potential",
      description: project?.analysisReport ? parseDescription(project.analysisReport.pricingPotentialScore) : "Sustainable revenue",
      score: project?.analysisReport ? parseScore(project.analysisReport.pricingPotentialScore) : 0,
      color: "emerald" as const,
    },
    {
      icon: Users,
      title: "Upsell Opportunities",
      description: project?.analysisReport ? parseDescription(project.analysisReport.upsellPotentialScore) : "Maximize profits",
      score: project?.analysisReport ? parseScore(project.analysisReport.upsellPotentialScore) : 0,
      color: "blue" as const,
    },
    {
      icon: Rocket,
      title: "Customer Power",
      description: project?.analysisReport ? parseDescription(project.analysisReport.customerPurchasingPowerScore) : "Ensure affordability",
      score: project?.analysisReport ? parseScore(project.analysisReport.customerPurchasingPowerScore) : 0,
      color: "purple" as const,
    },
  ]

  const averageScore = project?.analysisReport 
    ? (validationAspects.reduce((sum, aspect) => sum + aspect.score, 0) / validationAspects.length)
    : 0

  if (isLoading) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <MysticBackground />
        <FloatingParticles />
        <div className="w-full flex-1 p-6 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mystic-purple mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading project...</p>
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
        <div className="w-full flex-1 p-6 flex items-center justify-center">
          <div className="text-center">
            <div className="mb-4">
              <FileText className="h-16 w-16 mx-auto text-muted-foreground/50" />
            </div>
            <h3 className="text-2xl font-semibold mb-4 text-muted-foreground">
              Project Not Found
            </h3>
            <p className="text-muted-foreground/70 mb-8">
              {error || "The project you are looking for does not exist."}
            </p>
            <Button
              onClick={() => router.push("/home")}
              className="bg-gradient-to-r from-mystic-purple to-mystic-indigo hover:from-mystic-indigo hover:to-mystic-purple"
            >
              Back to Projects
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const IconComponent = getProjectIcon(project.id)
  return (
    <div className="min-h-screen relative overflow-hidden">
      <MysticBackground />
      <FloatingParticles />

      {/* Navbar */}
      <nav className="relative z-20 p-4 border-b border-border/50 bg-card/80 backdrop-blur-xl flex items-center justify-between w-full">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => router.push("/home")}
        >
          <MysticalLogo className="w-10 h-10 shrink-0" />
          <div>
            <h2 className="font-bold text-lg">
              <GlowText glowColor="purple" intensity="medium">
                BetaBae
              </GlowText>
            </h2>
            <p className="text-xs text-muted-foreground">AI SaaS validator</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            className="bg-mystic-purple/40 text-mystic-purple border border-mystic-purple/60 shadow-lg shadow-mystic-purple/20"
          >
            Analysis
          </Button>
          <Button
            variant="ghost"
            className="hover:bg-mystic-purple/20 hover:text-mystic-purple hover:border hover:border-mystic-purple/50"
            onClick={() => router.push(`/project/${projectId}/project-flow`)}
          >
            Diagram
          </Button>
          <Button
            variant="ghost"
            className="hover:bg-mystic-purple/20 hover:text-mystic-purple hover:border hover:border-mystic-purple/50"
          >
            Kanban Board
          </Button>
        </div>
      </nav>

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
                  {project.name}
                </GlowText>
              </h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>
                    Created {new Date(project.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span>
                    Last updated{" "}
                    {new Date(project.updatedAt).toLocaleDateString()}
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
              {project.description ||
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
      </div>
    </div>
  )
}
