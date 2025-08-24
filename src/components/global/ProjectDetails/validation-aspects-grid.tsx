"use client"

import React, { useEffect, useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import GlowText from "@/components/ui/glow-text"

interface ValidationAspect {
  title: string
  description: string
  score: number
  color: "purple" | "indigo" | "teal" | "emerald" | "blue" | "red"
  icon: React.ComponentType<{ className?: string }>
}

interface ValidationAspectsGridProps {
  validationAspects: ValidationAspect[]
}

export default function ValidationAspectsGrid({
  validationAspects,
}: ValidationAspectsGridProps) {
  const [animatedScores, setAnimatedScores] = useState<number[]>([])

  console.log("🔧 validationAspects called with:", validationAspects)
  console.log("🔧 animatedScores:", animatedScores)

  // Animate the progress bars on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const scores = validationAspects.map((aspect) => aspect.score)
      console.log("🔧 Setting animated scores:", scores)
      setAnimatedScores(scores)
    }, 300) // Start animation after 300ms

    return () => clearTimeout(timer)
  }, [validationAspects])

  return (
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
              <CardHeader>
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
                {/* Animated Progress Bar */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center text-sm"></div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ease-out ${
                        aspect.color === "purple"
                          ? "bg-gradient-to-r from-purple-500 to-indigo-500"
                          : aspect.color === "indigo"
                          ? "bg-gradient-to-r from-indigo-500 to-blue-500"
                          : aspect.color === "teal"
                          ? "bg-gradient-to-r from-teal-500 to-emerald-500"
                          : aspect.color === "emerald"
                          ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                          : aspect.color === "blue"
                          ? "bg-gradient-to-r from-blue-500 to-indigo-500"
                          : "bg-gradient-to-r from-red-500 to-red-600"
                      } shadow-lg`}
                      style={{
                        width: `${(animatedScores[index] || 0) * 10}%`,
                      }}
                    />
                  </div>
                </div>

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
  )
}
