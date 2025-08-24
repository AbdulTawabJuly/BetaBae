"use client"

import React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { FileText } from "lucide-react"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import GlowText from "@/components/ui/glow-text"

interface ProjectErrorProps {
  error?: string | null
}

export default function ProjectError({ error }: ProjectErrorProps) {
  const router = useRouter()

  return (
    <div className="min-h-screen relative overflow-hidden">
      <MysticBackground />
      <FloatingParticles />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center z-10 max-w-md mx-auto p-8">
          <div className="relative mb-8">
            {/* Glow effect behind icon */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 blur-2xl animate-pulse"></div>
            <div className="relative">
              <FileText className="h-24 w-24 mx-auto text-purple-400/60" />
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="text-3xl font-bold">
              <GlowText glowColor="purple" intensity="medium">
                Project Not Found
              </GlowText>
            </h3>
            <p className="text-muted-foreground/80 text-lg leading-relaxed">
              {error ||
                "The mystical project you seek has vanished into the digital ether."}
            </p>
          </div>

          <Button
            onClick={() => router.push("/home")}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-3 text-lg font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 transform hover:scale-105"
          >
            Return to Projects
          </Button>
        </div>
      </div>
    </div>
  )
}
