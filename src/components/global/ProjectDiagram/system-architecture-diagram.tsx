"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { getDiagramByProjectId, generateDiagram } from "@/lib/api"
import MermaidDiagram from "@/components/ui/mermaid-diagram"
import { Button } from "@/components/ui/button"
import { LoaderIcon, RefreshCw } from "lucide-react"
import { SystemArchitectureDiagram } from "@/lib/openai"

interface SystemArchitectureProps {
  projectName: string
  projectDescription: string
  coreFeatures: any
  recommendedTechStack: any
  userId: string
}

export default function SystemArchitectureSection({
  projectName,
  projectDescription,
  coreFeatures,
  recommendedTechStack,
  userId,
}: SystemArchitectureProps) {
  const { id: projectId } = useParams<{ id: string }>()
  const [diagram, setDiagram] = useState<SystemArchitectureDiagram | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Fetch existing diagram on component mount
  useEffect(() => {
    async function fetchDiagram() {
      try {
        setIsLoading(true)
        setError(null)

        const response = await getDiagramByProjectId(projectId)

        if (response.success && response.data) {
          setDiagram(response.data.systemArchitecture)
        } else {
          // No diagram found or error
          setDiagram(null)
        }
      } catch (err) {
        console.error("Error fetching diagram:", err)
        setError("Failed to load diagram")
      } finally {
        setIsLoading(false)
      }
    }

    fetchDiagram()
  }, [projectId])

  // Generate new diagram
  const handleGenerateDiagram = async () => {
    try {
      console.log("🚀 Starting diagram generation...")
      console.log("Project ID:", projectId)
      console.log("Project Name:", projectName)
      console.log("Core Features:", JSON.stringify(coreFeatures))
      console.log("Tech Stack:", JSON.stringify(recommendedTechStack))
      
      setIsGenerating(true)
      setError(null)

      console.log("📤 Sending request to generate diagram API...")
      const response = await generateDiagram({
        projectId,
        userId,
        projectName,
        projectDescription,
        coreFeatures,
        recommendedTechStack,
      })
      console.log("📥 Received response from generate diagram API:", response)

      if (response.success && response.data) {
        console.log("✅ Diagram generation successful, updating state")
        setDiagram(response.data.systemArchitecture)
      } else {
        console.error("❌ Diagram generation failed:", response.error)
        setError(response.error || "Failed to generate diagram")
      }
    } catch (err) {
      console.error("❌ Error generating diagram:", err)
      setError("Failed to generate diagram")
    } finally {
      setIsGenerating(false)
      console.log("🏁 Diagram generation process completed")
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          System Architecture Diagram
        </h2>
        <Button
          onClick={handleGenerateDiagram}
          disabled={isGenerating}
          variant="outline"
          className="bg-white/5 hover:bg-white/10"
        >
          {isGenerating ? (
            <>
              <LoaderIcon className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : diagram ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Regenerate Diagram
            </>
          ) : (
            "Generate Diagram"
          )}
        </Button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-500">
          {error}
        </div>
      )}

      <div className="h-[600px] w-full">
        {isLoading ? (
          <div className="h-full flex items-center justify-center bg-black/20 backdrop-blur-sm rounded-lg">
            <div className="animate-pulse text-muted-foreground">
              Loading diagram...
            </div>
          </div>
        ) : (
          <MermaidDiagram
            diagram={diagram?.diagram || ""}
            className="h-full w-full"
          />
        )}
      </div>
    </div>
  )
}
