"use client"

import React from "react"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import KanbanBoard from "@/components/global/Kanban/kanban-board"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Copy } from "lucide-react"

const memoryBankPlaceholder = `# Memory Bank Script (Placeholder)

Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

## Sections
- Overview
- Key Entities
- Core Flows
- Edge Cases

### Overview
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

### Key Entities
- User
- Session
- Project
- Analysis

### Core Flows
Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.

### Edge Cases
Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`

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
            <div className="flex-1 flex flex-col max-w-4xl w-full mx-auto">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-semibold text-white/90">Memory Bank</h2>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    await navigator.clipboard.writeText(memoryBankPlaceholder)
                  }}
                >
                  <Copy className="mr-2" /> Copy
                </Button>
              </div>
              <div className="min-h-[320px] bg-black/30 border border-white/10 rounded-md p-4 text-white/90 overflow-auto shadow-inner">
                <pre className="whitespace-pre-wrap font-mono text-sm leading-6">{memoryBankPlaceholder}</pre>
              </div>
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
