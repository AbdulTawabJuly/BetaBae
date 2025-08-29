"use client"

import React from "react"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import KanbanBoard from "@/components/global/Kanban/kanban-board"

export default function ProjectProgressPage() {
  return (
    <>
      <MysticBackground />
      <FloatingParticles />

      {/* Main Content */}
      <div className="w-full flex-1 p-6 flex flex-col">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Project Progress
          </h1>
          <p className="text-muted-foreground">
            Manage your project tasks and track progress
          </p>
        </div>

        {/* Kanban Board */}
        <div className="flex-1 flex justify-center items-center">
          <KanbanBoard />
        </div>
      </div>
    </>
  )
}
