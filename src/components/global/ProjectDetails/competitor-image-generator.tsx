"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ImageIcon, Download, RefreshCw } from "lucide-react"
import { generateCompetitorImage, getCachedImage, downloadAndCacheImage } from "@/lib/api/competitor-images"
import { Competitor } from "@/types/analysis-report"

interface CompetitorImageGeneratorProps {
  competitor: Competitor
}

export function CompetitorImageGenerator({ competitor }: CompetitorImageGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isDownloading, setIsDownloading] = useState(false)

  // Check for cached image on component mount
  useState(() => {
    const cachedImage = getCachedImage(competitor.name)
    if (cachedImage) {
      setImageUrl(cachedImage)
    }
  })

  const handleGenerateImage = async () => {
    setIsGenerating(true)
    setError(null)

    try {
      const result = await generateCompetitorImage({
        imageDescription: competitor.imageDescription,
        competitorName: competitor.name,
      })

      if (result.success && result.data?.imageUrl) {
        setImageUrl(result.data.imageUrl)
        
        // Cache the image
        try {
          await downloadAndCacheImage(result.data.imageUrl, competitor.name)
        } catch (cacheError) {
          console.warn("Failed to cache image:", cacheError)
        }
      } else {
        setError(result.error || "Failed to generate image")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownloadImage = async () => {
    if (!imageUrl) return

    setIsDownloading(true)
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${competitor.name.toLowerCase().replace(/\s+/g, '-')}-dashboard.png`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      console.error("Failed to download image:", err)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5" />
          {competitor.name} Dashboard
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!imageUrl ? (
          <div className="text-center py-8">
            <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">
              Generate a visual representation of {competitor.name}'s dashboard
            </p>
            <Button 
              onClick={handleGenerateImage} 
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <ImageIcon className="h-4 w-4 mr-2" />
                  Generate Dashboard Image
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative">
              <img
                src={imageUrl}
                alt={`${competitor.name} dashboard`}
                className="w-full h-auto rounded-lg border"
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleDownloadImage}
                disabled={isDownloading}
                variant="outline"
                className="flex-1"
              >
                {isDownloading ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </>
                )}
              </Button>
              <Button
                onClick={handleGenerateImage}
                disabled={isGenerating}
                variant="outline"
              >
                {isGenerating ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        )}
        
        {error && (
          <div className="text-red-500 text-sm bg-red-50 p-3 rounded-md">
            {error}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
