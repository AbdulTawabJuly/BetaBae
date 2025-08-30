"use client"

import React from "react"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import MysticalLogo from "@/components/ui/mystical-logo"
import GlowText from "@/components/ui/glow-text"

interface ProjectNavbarProps {
  projectId: string
}

export default function ProjectNavbar({ projectId }: ProjectNavbarProps) {
  const router = useRouter()
  const pathname = usePathname()

  const isAnalysisPage = pathname === `/project/${projectId}`
  const isDiagramPage = pathname === `/project/${projectId}/project-flow`
  const isProjectProgressPage = pathname === `/project/${projectId}/project-progress`

  return (
    <nav className="relative z-20 p-4 border-b border-border/50 bg-card/80 backdrop-blur-xl flex items-center justify-between w-full">
      {/* Logo */}
      <div
        className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
        onClick={() => router.push("/home")}
      >
        <MysticalLogo className="w-10 h-10 shrink-0" />
        <div>
          <h2 className="font-bold text-lg">
            <GlowText glowColor="purple" intensity="medium">
              BetaBae
            </GlowText>
          </h2>
          <p className="text-xs text-muted-foreground">AI SaaS validator</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          className={
            isAnalysisPage
              ? "bg-mystic-purple/40 text-mystic-purple border border-mystic-purple/60 shadow-lg shadow-mystic-purple/20"
              : "hover:bg-mystic-purple/20 hover:text-mystic-purple hover:border hover:border-mystic-purple/50"
          }
          onClick={() => router.push(`/project/${projectId}`)}
        >
          Analysis
        </Button>
        <Button
          variant="ghost"
          className={
            isDiagramPage
              ? "bg-mystic-purple/40 text-mystic-purple border border-mystic-purple/60 shadow-lg shadow-mystic-purple/20"
              : "hover:bg-mystic-purple/20 hover:text-mystic-purple hover:border hover:border-mystic-purple/50"
          }
          onClick={() => router.push(`/project/${projectId}/project-flow`)}
        >
          Project Flow
        </Button>
        <Button
          variant="ghost"
          className={
            isProjectProgressPage
              ? "bg-mystic-purple/40 text-mystic-purple border border-mystic-purple/60 shadow-lg shadow-mystic-purple/20"
              : "hover:bg-mystic-purple/20 hover:text-mystic-purple hover:border hover:border-mystic-purple/50"
          }
          onClick={() => router.push(`/project/${projectId}/project-progress`)}
        >
          Project Progress
        </Button>
      </div>
    </nav>
  )
}
