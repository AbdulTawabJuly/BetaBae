"use client"

import React from "react"
import { useParams } from "next/navigation"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import ProjectNavbar from "@/components/global/Navbar/project-navbar"

export default function KanbanPage() {
  const params = useParams()
  const projectId = params.id as string

  return (
    <div className="min-h-screen relative overflow-hidden">
      <MysticBackground />
      <FloatingParticles />

      {/* Navbar */}
      <ProjectNavbar projectId={projectId} />

      {/* Main Content */}
      <div className="w-full flex-1 p-6 flex flex-col">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Kanban Board
          </h1>
          <p className="text-muted-foreground">
            Project management and task tracking coming soon...
          </p>
        </div>
      </div>
    </div>
  )
}
