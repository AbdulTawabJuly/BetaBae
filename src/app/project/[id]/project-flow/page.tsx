"use client"

import React, { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import SystemArchitectureSection from "@/components/global/ProjectDiagram/system-architecture-diagram"
import { Background, BackgroundVariant, ReactFlowProvider } from "reactflow"
import { getDiagramByProjectId } from "@/lib/api"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Temporary userId until we have authentication
const TEMP_USER_ID = "user_123456789"

export default function ProjectFlowPage() {
  const { id: projectId } = useParams<{ id: string }>()
  const [project, setProject] = useState<any>(null)
  const [analysisReport, setAnalysisReport] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Fetch project and analysis report data
  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true)

        // Fetch project data
        const projectResponse = await fetch(`/api/projects/${projectId}`)
        const projectData = await projectResponse.json()

        if (projectData.success && projectData.data) {
          setProject(projectData.data)

          // Fetch analysis report data
          const analysisResponse = await fetch(
            `/api/analysis-reports/project/${projectId}`
          )
          const analysisData = await analysisResponse.json()

          if (analysisData.success && analysisData.data) {
            setAnalysisReport(analysisData.data)
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [projectId])

  return (
    <>
      <MysticBackground />
      <FloatingParticles />
      {/* Main Content */}
      <div className="w-full flex-1 p-6 flex flex-col">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Project Flow Diagrams
          </h1>
          <p className="text-muted-foreground">
            Visualize your project's architecture and flow
          </p>
        </div>

        <Tabs defaultValue="system" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
            <TabsTrigger value="system">System Architecture</TabsTrigger>
            <TabsTrigger value="user">User Flow</TabsTrigger>
          </TabsList>

          <TabsContent value="system" className="mx-6">
            {isLoading ? (
              <div className="h-[600px] flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg">
                <div className="animate-pulse text-muted-foreground">
                  Loading project data...
                </div>
              </div>
            ) : project && analysisReport ? (
              <SystemArchitectureSection
                projectName={project.name}
                projectDescription={project.description || ""}
                coreFeatures={analysisReport.coreFeatures}
                recommendedTechStack={analysisReport.recommendedTechStack}
                userId={TEMP_USER_ID}
              />
            ) : (
              <div className="h-[600px] flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg">
                <div className="text-muted-foreground text-center">
                  <p>Project or analysis data not available</p>
                  <p className="text-sm">
                    Please ensure the project has been analyzed first
                  </p>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="user" className="mx-6">
            <div className="h-[600px] rounded-lg border-2 border-border/50 bg-white/10 backdrop-blur-sm overflow-hidden">
              <ReactFlowProvider>
                <Background
                  variant={BackgroundVariant.Dots}
                  gap={20}
                  size={1}
                  color="#a855f7"
                  className="opacity-30"
                />
                <div className="flex items-center justify-center h-full">
                  <p className="text-muted-foreground">
                    Interactive user flow diagram coming soon...
                  </p>
                </div>
              </ReactFlowProvider>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
