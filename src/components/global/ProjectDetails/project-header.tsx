"use client"

import React from "react"
import { Calendar, FileText } from "lucide-react"
import GlowText from "@/components/ui/glow-text"
import { ProjectWithAnalysis } from "@/types/project"
import { getProjectIcon } from "@/constants/projects"

interface ProjectHeaderProps {
  project: ProjectWithAnalysis
}

export default function ProjectHeader({ project }: ProjectHeaderProps) {
  const IconComponent = getProjectIcon(project.id)

  return (
    <div className="mb-8">
      <div className="flex items-start gap-6">
        <div className="p-4 rounded-full bg-gradient-to-br from-mystic-purple/20 to-mystic-indigo/20">
          <IconComponent className="h-12 w-12 text-mystic-purple" />
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-2">
            <GlowText glowColor="purple" intensity="medium">
              {project.name}
            </GlowText>
          </h1>
          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>
                Created {new Date(project.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>
                Last updated{" "}
                {new Date(project.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
