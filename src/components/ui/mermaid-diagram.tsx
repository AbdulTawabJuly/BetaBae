"use client"

import { useEffect, useRef, useState } from "react"
import mermaid from "mermaid"
import { sanitizeMermaidDiagram } from "@/lib/utils/mermaid-sanitizer"

interface MermaidDiagramProps {
  diagram: string
  className?: string
}

export default function MermaidDiagram({
  diagram,
  className = "",
}: MermaidDiagramProps) {
  const [svgContent, setSvgContent] = useState<string>("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const mermaidRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize mermaid
    mermaid.initialize({
      startOnLoad: false,
      theme: "dark",
      securityLevel: "strict",
      flowchart: {
        htmlLabels: true,
        curve: "basis",
      },
      themeVariables: {
        primaryColor: "#a855f7",
        primaryTextColor: "#ffffff",
        primaryBorderColor: "#a855f7",
        lineColor: "#a855f7",
        secondaryColor: "#ec4899",
        tertiaryColor: "#0f172a",
      },
    })

    const renderDiagram = async () => {
      if (!diagram) {
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        setError(null)

        // Sanitize the diagram to fix common syntax issues
        console.log("Original diagram:", diagram)
        const sanitizedDiagram = sanitizeMermaidDiagram(diagram)
        console.log("Sanitized diagram:", sanitizedDiagram)

        // Generate a unique ID for the diagram
        const id = `mermaid-${Math.random().toString(36).substring(2, 11)}`

        try {
          // Render the diagram
          const { svg } = await mermaid.render(id, sanitizedDiagram)
          setSvgContent(svg)
        } catch (renderErr) {
          console.error("Error rendering sanitized diagram:", renderErr)
          
          // If sanitized version fails, try with a more aggressive fix
          console.log("Attempting fallback render with basic flowchart...")
          
          // Create a very simple flowchart as fallback
          const fallbackDiagram = `flowchart TD
            A[Project: ${diagram.length > 20 ? 'Complex System' : 'System'}]
            B[Frontend]
            C[Backend]
            D[Database]
            A --> B
            A --> C
            C --> D`
            
          const { svg } = await mermaid.render(`${id}-fallback`, fallbackDiagram)
          setSvgContent(svg)
          setError("Original diagram had syntax errors. Showing simplified version.")
        }
      } catch (err) {
        console.error("Error rendering Mermaid diagram:", err)
        setError(
          err instanceof Error
            ? err.message
            : "Failed to render diagram. Please check the syntax."
        )
      } finally {
        setIsLoading(false)
      }
    }

    renderDiagram()
  }, [diagram])

  if (isLoading) {
    return (
      <div className={`flex items-center justify-center h-80 ${className}`}>
        <div className="animate-pulse text-muted-foreground">
          Rendering diagram...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className={`flex items-center justify-center h-80 bg-red-500/10 rounded-lg p-4 ${className}`}
      >
        <div className="text-red-500">
          <h3 className="font-semibold">Error rendering diagram</h3>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    )
  }

  if (!diagram) {
    return (
      <div
        className={`flex items-center justify-center h-80 bg-muted/50 rounded-lg ${className}`}
      >
        <div className="text-muted-foreground text-center">
          <p>No diagram available</p>
          <p className="text-sm">Generate a diagram to see it here</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`overflow-auto bg-black/20 backdrop-blur-sm rounded-lg p-4 ${className}`}
      ref={mermaidRef}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  )
}
