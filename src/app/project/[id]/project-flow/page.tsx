"use client"

import React, { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import MysticalLogo from "@/components/ui/mystical-logo"
import GlowText from "@/components/ui/glow-text"
import { getProject } from "@/lib/api"
import { Project } from "@/types/project"
import { Background, BackgroundVariant, ReactFlowProvider } from "reactflow"

export default function ProjectFlowPage() {
  const router = useRouter()


  return (
    <div className="min-h-screen relative overflow-hidden">
      <MysticBackground />
      <FloatingParticles />
      {/* Main Content */}
      <div className="w-full flex-1 p-6 flex flex-col">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Project Flow Diagram
          </h1>
          <p className="text-muted-foreground">
            Interactive user flow and project diagram coming soon...
          </p>
        </div>

        {/* Dotted Background Canvas */}
        <div
          className="mx-6 mb-6 rounded-lg border-2 border-border/50 bg-white/10 backdrop-blur-sm overflow-hidden"
          style={{ height: "600px" }}
        >
          <ReactFlowProvider>
            <Background
              variant={BackgroundVariant.Dots}
              gap={20}
              size={1}
              color="#a855f7"
              className="opacity-30"
            />
          </ReactFlowProvider>
        </div>
      </div>
    </div>
  )
}
