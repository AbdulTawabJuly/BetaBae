"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import GlowText from "@/components/ui/glow-text"
import { PricingModel } from "@/types/project"

interface PricingModelSectionProps {
  pricingModel?: PricingModel
}

export default function PricingModelSection({
  pricingModel,
}: PricingModelSectionProps) {
  if (!pricingModel) {
    return null
  }

  const plans = [
    {
      key: "basicPlan",
      title: "Basic Plan",
      icon: "🚀",
      color: "teal" as const,
      plan: pricingModel.basicPlan,
    },
    {
      key: "proPlan",
      title: "Pro Plan",
      icon: "⚡",
      color: "purple" as const,
      plan: pricingModel.proPlan,
    },
    {
      key: "enterprisePlan",
      title: "Enterprise Plan",
      icon: "🏢",
      color: "emerald" as const,
      plan: pricingModel.enterprisePlan,
    },
  ]

  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold mb-6">
        <GlowText glowColor="blue" intensity="medium">
          Pricing Model
        </GlowText>
      </h3>

      {/* Pricing Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {plans.map((planData) => (
          <Card
            key={planData.key}
            className="relative overflow-hidden border-2 border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/95 transition-all duration-500 ease-out group hover:scale-105 cursor-pointer transform-gpu hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:border-purple-500/80"
          >
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                {/* Icon with glow */}
                <div
                  className={`p-3 rounded-lg bg-gradient-to-br ${
                    planData.color === "purple"
                      ? "from-mystic-purple to-mystic-indigo"
                      : planData.color === "teal"
                      ? "from-mystic-teal to-mystic-emerald"
                      : "from-mystic-emerald to-mystic-teal"
                  } group-hover:scale-110 transition-transform duration-300`}
                >
                  <span className="text-xl">{planData.icon}</span>
                </div>

                {/* Plan title and price */}
                <div>
                  <CardTitle className="text-lg">
                    <GlowText glowColor={planData.color} intensity="low">
                      {planData.title}
                    </GlowText>
                  </CardTitle>
                  <p className="text-2xl font-bold text-white/90 mt-1">
                    {planData.plan.price}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              {/* Features list */}
              <div className="space-y-3">
                <h5 className="text-sm font-medium text-white/90 mb-3">
                  Features:
                </h5>
                <ul className="space-y-2">
                  {planData.plan.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-muted-foreground/80"
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                          planData.color === "purple"
                            ? "bg-purple-400"
                            : planData.color === "teal"
                            ? "bg-teal-400"
                            : "bg-emerald-400"
                        }`}
                      />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>

            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-mystic-purple/10 to-mystic-indigo/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </Card>
        ))}
      </div>
    </div>
  )
}
