"use client"

import React from "react"
import { useParams } from "next/navigation"
import ProjectNavbar from "@/components/global/Navbar/project-navbar"

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const params = useParams()
  const projectId = params.id as string

  return (
    <div className="min-h-screen relative overflow-hidden">
      <ProjectNavbar projectId={projectId} />
      {children}
    </div>
  )
}
