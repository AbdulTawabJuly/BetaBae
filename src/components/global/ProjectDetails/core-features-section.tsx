"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import GlowText from "@/components/ui/glow-text"
import { getTechStackColor } from "@/constants/tech-stack"
import { CoreFeature } from "@/types/analysis-report"

interface CoreFeaturesData {
  mvpEssentials: CoreFeature[]
  competitiveAdvantages: CoreFeature[]
  userRetention: CoreFeature[]
}

interface CoreFeaturesSectionProps {
  coreFeatures?: CoreFeaturesData | string[]
}

export default function CoreFeaturesSection({
  coreFeatures,
}: CoreFeaturesSectionProps) {
  // Handle case where coreFeatures is a string array (old format)
  if (Array.isArray(coreFeatures)) {
    return null
  }

  // Handle case where coreFeatures is undefined or doesn't have mvpEssentials
  if (!coreFeatures || !coreFeatures.mvpEssentials?.length) {
    return null
  }

  const categories = [
    {
      key: "mvpEssentials",
      title: "MVP Essentials",
      description:
        "Core features required for the product to work and solve the primary user problem",
      icon: "🎯",
      color: "teal" as const,
    },
    {
      key: "competitiveAdvantages",
      title: "Competitive Advantages",
      description:
        "Features that set this SaaS apart from competitors and create unique market positioning",
      icon: "🏆",
      color: "purple" as const,
    },
    {
      key: "userRetention",
      title: "User Retention",
      description:
        "Features that keep users engaged, create switching costs, or build habit-forming behaviors",
      icon: "🔒",
      color: "emerald" as const,
    },
  ]

  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold mb-6">
        <GlowText glowColor="blue" intensity="medium">
          Core Features
        </GlowText>
      </h3>

      {/* Core features categories grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => {
          const features = coreFeatures[
            category.key as keyof CoreFeaturesData
          ] as CoreFeature[]

          if (!features || features.length === 0) {
            return null
          }

          return (
            <Card
              key={category.key}
              className="relative overflow-hidden border-2 border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/95 transition-all duration-500 ease-out group hover:scale-105 cursor-pointer transform-gpu hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:border-purple-500/80"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  {/* Icon with glow */}
                  <div
                    className={`p-3 rounded-lg bg-gradient-to-br ${
                      category.color === "purple"
                        ? "from-mystic-purple to-mystic-indigo"
                        : category.color === "teal"
                        ? "from-mystic-teal to-mystic-emerald"
                        : "from-mystic-emerald to-mystic-teal"
                    } group-hover:scale-110 transition-transform duration-300`}
                  >
                    <span className="text-xl">{category.icon}</span>
                  </div>

                  {/* Category title */}
                  <div>
                    <CardTitle className="text-lg">
                      <GlowText glowColor={category.color} intensity="low">
                        {category.title}
                      </GlowText>
                    </CardTitle>
                    <p className="text-xs text-muted-foreground/70 mt-1">
                      {category.description}
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Features list */}
                <div className="space-y-8">
                  {features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="border-l-2 border-muted-foreground/20 pl-4 py-2"
                    >
                      {/* Feature name */}
                      <h5 className="text-sm font-semibold text-white/90 mb-2">
                        {feature.name}
                      </h5>

                      {/* Feature description */}
                      <p className="text-xs text-muted-foreground/80 mb-2 leading-relaxed">
                        {feature.description}
                      </p>

                      {/* Implementation details */}
                      <div className="bg-muted/20 rounded-md p-2">
                        <p className="text-xs text-muted-foreground/60 font-mono">
                          <span className="text-emerald-400">
                            Implementation:
                          </span>{" "}
                          {feature.implementation}
                        </p>
                      </div>
                    </div>
                  ))}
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
