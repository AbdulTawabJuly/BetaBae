"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import GlowText from "@/components/ui/glow-text"
import { getTechStackIcon, getTechStackColor } from "@/constants/tech-stack"

interface TechStackData {
  suggestions: string[]
  reasoning: string
}

interface TechStackSectionProps {
  recommendedTechStack?: Record<string, TechStackData>
}

const capitalizeTechName = (techName: string): string => {
  return techName.charAt(0).toUpperCase() + techName.slice(1)
}

export default function TechStackSection({
  recommendedTechStack,
}: TechStackSectionProps) {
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

      {/* Tech stack categories grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Object.entries(recommendedTechStack).map(([category, data], index) => {
          const Icon = getTechStackIcon(data.suggestions[0] || category) // Use first tech or category for icon
          const color = getTechStackColor(index)

          return (
            <Card
              key={category}
              className="relative overflow-hidden border-2 border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/95 transition-all duration-500 ease-out group hover:scale-105 cursor-pointer transform-gpu hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:border-purple-500/80"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  {/* Icon with glow */}
                  <div
                    className={`p-2.5 rounded-lg bg-gradient-to-br ${
                      color === "purple"
                        ? "from-mystic-purple to-mystic-indigo"
                        : color === "indigo"
                        ? "from-mystic-indigo to-mystic-blue"
                        : color === "teal"
                        ? "from-mystic-teal to-mystic-emerald"
                        : color === "emerald"
                        ? "from-mystic-emerald to-mystic-teal"
                        : "from-mystic-blue to-mystic-indigo"
                    } group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>

                  {/* Category title */}
                  <div>
                    <CardTitle className="text-base">
                      <GlowText glowColor={color} intensity="low">
                        {category
                          .replace(/([A-Z])/g, " $1")
                          .trim()
                          .split(" ")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() +
                              word.slice(1).toLowerCase()
                          )
                          .join(" ")}
                      </GlowText>
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Category reasoning */}
                <p className="text-xs text-muted-foreground/80 mb-3 leading-relaxed line-clamp-3">
                  {data.reasoning}
                </p>

                {/* Tech suggestions as bullet points */}
                <div className="space-y-1.5">
                  <h5 className="text-xs font-medium text-white/90 mb-1.5">
                    Recommended Technologies:
                  </h5>
                  <ul className="space-y-1">
                    {data.suggestions.map((tech, techIndex) => (
                      <li
                        key={techIndex}
                        className="flex items-center gap-2 text-xs text-muted-foreground/70"
                      >
                        <div
                          className={`w-1 h-1 rounded-full ${
                            color === "purple"
                              ? "bg-purple-400"
                              : color === "indigo"
                              ? "bg-indigo-400"
                              : color === "teal"
                              ? "bg-teal-400"
                              : color === "emerald"
                              ? "bg-emerald-400"
                              : "bg-blue-400"
                          }`}
                        />
                        <span className="line-clamp-1">
                          {capitalizeTechName(tech)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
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
