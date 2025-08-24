"use client"

import React from "react"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import GlowText from "@/components/ui/glow-text"

export default function ProjectLoading() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <MysticBackground />
      <FloatingParticles />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center z-10">
          <div className="relative mb-6 flex justify-center items-center">
            <div className="relative w-20 h-20 rounded-full border-4 border-purple-500/30 border-t-purple-400 animate-spin"></div>
          </div>
          <div className="space-y-2">
            <p className="text-xl font-semibold text-white">
              <GlowText glowColor="purple" intensity="medium">
                Loading Project
              </GlowText>
            </p>
            <p className="text-muted-foreground/70 text-sm">
              Gathering mystical insights...
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
