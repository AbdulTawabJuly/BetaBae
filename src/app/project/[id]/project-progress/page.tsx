"use client"

import React from "react"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import KanbanBoard from "@/components/global/Kanban/kanban-board"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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

        {/* Tabs */}
        <Tabs defaultValue="kanban" className="flex-1 flex flex-col">
          <div className="flex w-full justify-center">
            <TabsList className="mb-4">
              <TabsTrigger value="kanban">Kanban</TabsTrigger>
              <TabsTrigger value="memory-bank">Memory Bank</TabsTrigger>
              <TabsTrigger value="user-flow">User Flow</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="kanban" className="flex-1 flex">
            <div className="flex-1 flex justify-center items-center">
              <KanbanBoard />
            </div>
          </TabsContent>

          <TabsContent value="memory-bank" className="flex-1 flex">
            <div className="flex-1 flex justify-center items-center text-muted-foreground">
              Coming soon
            </div>
          </TabsContent>

          <TabsContent value="user-flow" className="flex-1 flex">
            <div className="flex-1 flex justify-center items-center text-muted-foreground">
              Coming soon
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
