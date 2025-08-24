"use client"

import React from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import GlowText from "@/components/ui/glow-text"
import { ProjectWithAnalysis } from "@/types/project"

interface ProjectDescriptionProps {
  project: ProjectWithAnalysis
}

export default function ProjectDescription({ project }: ProjectDescriptionProps) {
  return (
    <Card className="mb-8 border-2 border-border/50 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl">
          <GlowText glowColor="indigo" intensity="low">
            Project Description
          </GlowText>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed text-2xl">
          {project.description ||
            "No description available for this project."}
        </p>
      </CardContent>
    </Card>
  )
}
