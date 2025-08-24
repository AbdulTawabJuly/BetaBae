"use client"

import React from "react"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import GlowText from "@/components/ui/glow-text"
import { getTechStackIcon, getTechStackColor } from "@/constants/tech-stack"

interface TechStackData {
  suggestions: string[]
  reasoning: string
}

interface TechStackSectionProps {
  recommendedTechStack?: Record<string, TechStackData>
}

export default function TechStackSection({ recommendedTechStack }: TechStackSectionProps) {
  if (!recommendedTechStack || Object.keys(recommendedTechStack).length === 0) {
    return null
  }

  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold mb-6">
        <GlowText glowColor="teal" intensity="medium">
          Recommended Tech Stack
        </GlowText>
      </h3>

      {/* Display tech stack by category */}
      {Object.entries(recommendedTechStack).map(([category, data]) => (
        <div key={category} className="mb-8">
          <h4 className="text-xl font-semibold mb-4 text-muted-foreground/80 border-b border-border/50 pb-2 capitalize">
            {category.replace(/([A-Z])/g, ' $1').trim()}
          </h4>
          
          {/* Category reasoning */}
          <p className="text-sm text-muted-foreground/70 mb-4 italic">
            {data.reasoning}
          </p>
          
          {/* Tech suggestions grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.suggestions.map((tech, index) => {
              const Icon = getTechStackIcon(tech)
              const color = getTechStackColor(index)
              
              return (
                <Card
                  key={`${category}-${index}`}
                  className="relative overflow-hidden border border-border/30 bg-card/60 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 group hover:scale-[1.02] cursor-pointer"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Icon with glow */}
                      <div className="relative">
                        <div
                          className={`p-2.5 rounded-lg bg-gradient-to-br ${
                            color === "purple"
                              ? "from-purple-500/20 to-purple-600/20 border border-purple-500/30"
                              : color === "indigo"
                              ? "from-indigo-500/20 to-indigo-600/20 border border-indigo-500/30"
                              : color === "teal"
                              ? "from-teal-500/20 to-teal-600/20 border border-teal-500/30"
                              : color === "emerald"
                              ? "from-emerald-500/20 to-emerald-600/20 border border-emerald-500/30"
                              : color === "blue"
                              ? "from-blue-500/20 to-blue-600/20 border border-blue-500/30"
                              : "from-red-500/20 to-red-600/20 border border-red-500/30"
                          } group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Icon
                            className={`h-4 w-4 ${
                              color === "purple"
                                ? "text-purple-400"
                                : color === "indigo"
                                ? "text-indigo-400"
                                : color === "teal"
                                ? "text-teal-400"
                                : color === "emerald"
                                ? "text-emerald-400"
                                : color === "blue"
                                ? "text-blue-400"
                                : "text-red-400"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h5 className="font-medium text-sm text-white mb-1 group-hover:text-white/90 transition-colors">
                          {tech}
                        </h5>
                      </div>
                    </div>

                    {/* Subtle hover glow */}
                    <div
                      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-lg ${
                        color === "purple"
                          ? "bg-gradient-to-r from-purple-500/5 to-purple-600/5"
                          : color === "indigo"
                          ? "bg-gradient-to-r from-indigo-500/5 to-indigo-600/5"
                          : color === "teal"
                          ? "bg-gradient-to-r from-teal-500/5 to-teal-600/5"
                          : color === "emerald"
                          ? "bg-gradient-to-r from-emerald-500/5 to-emerald-600/5"
                          : color === "blue"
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
      ))}
    </div>
  )
}
