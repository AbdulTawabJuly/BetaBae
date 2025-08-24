"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import GlowText from "@/components/ui/glow-text"
import { Improvement } from "@/types/analysis-report"

interface ImprovementsSectionProps {
  improvements: Improvement[]
}

export default function ImprovementsSection({
  improvements,
}: ImprovementsSectionProps) {
  if (!improvements || improvements.length === 0) {
    return null
  }

  // Group improvements by title
  const groupedImprovements = improvements.reduce((acc, improvement) => {
    const title = improvement.title
    if (!acc[title]) {
      acc[title] = []
    }
    acc[title].push(improvement)
    return acc
  }, {} as Record<string, Improvement[]>)

  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold mb-6">
        <GlowText glowColor="emerald" intensity="medium">
          Recommended Improvements
        </GlowText>
      </h3>

      <Card className="relative overflow-hidden border-2 border-border/100 bg-card/80 backdrop-blur-sm hover:bg-card/95 transition-all duration-500 ease-out">
        <CardHeader>
          <CardTitle className="text-xl">
            <GlowText glowColor="emerald" intensity="low">
              Strategic Enhancements
            </GlowText>
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="space-y-6">
            {Object.entries(groupedImprovements).map(
              ([title, improvementList]) => (
                <div
                  key={title}
                  className="p-4 rounded-lg border border-border/80 bg-background/50 hover:bg-background/80 transition-all duration-300"
                >
                  <h4 className="font-semibold text-lg text-foreground mb-3">
                    {title}
                  </h4>

                                     <ul className="space-y-2">
                     {improvementList.map((improvement, index) => (
                       <li
                         key={improvement.id || index}
                         className="group relative overflow-hidden rounded-md p-2 transition-all duration-300 hover:bg-gradient-to-r hover:from-orange-500/20 hover:via-red-500/20 hover:to-yellow-500/20"
                       >
                         <span className="text-muted-foreground group-hover:text-orange-800 dark:group-hover:text-orange-200 transition-colors duration-300">
                           {improvement.description}
                         </span>
                         
                         {/* Burning effect overlay */}
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                           <div className="absolute inset-0 bg-gradient-to-r from-orange-400/30 via-red-500/30 to-yellow-400/30 animate-pulse"></div>
                           <div className="absolute inset-0 bg-gradient-to-t from-transparent via-orange-300/20 to-transparent animate-bounce"></div>
                           <div className="absolute -top-1 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 animate-pulse"></div>
                           <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 via-red-500 to-orange-500 animate-pulse"></div>
                         </div>
                       </li>
                     ))}
                   </ul>
                </div>
              )
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
