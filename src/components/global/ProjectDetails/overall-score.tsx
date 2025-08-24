"use client"

import React from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import GlowText from "@/components/ui/glow-text"

interface OverallScoreProps {
  averageScore: number
}

export default function OverallScore({ averageScore }: OverallScoreProps) {
  return (
    <Card className="mb-8 border-2 border-border/50 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl">
          <GlowText glowColor="emerald" intensity="low">
            Overall Validation Score
          </GlowText>
        </CardTitle>
        <CardDescription>
          AI-powered analysis across six critical dimensions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <div className="text-6xl font-bold mb-4">
            <GlowText glowColor="emerald" intensity="high">
              {averageScore.toFixed(1)}
            </GlowText>
          </div>
          <p className="text-muted-foreground">out of 10.0</p>
        </div>
      </CardContent>
    </Card>
  )
}
