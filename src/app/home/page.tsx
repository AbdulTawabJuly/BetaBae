"use client"

import React, { useState, useEffect, useRef } from "react"
import GlowText from "@/components/ui/glow-text"
import NotFound from "@/components/global/not-found/not-found"
import DashboardLayout from "@/components/ui/dashboard-layout"
import ProjectCard from "@/components/ui/project-card"
import Pagination from "@/components/ui/pagination"
import { gsap } from "gsap"
import { getProjects, deleteProject } from "@/lib/api"
import { Project } from "@/types/project"

const ITEMS_PER_PAGE = 8

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  // const [isModalOpen, setIsModalOpen] = useState(false); // Not used yet
  const projectsRef = useRef<HTMLDivElement>(null)

  // Calculate pagination
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentProjects = projects.slice(startIndex, endIndex)

  // Fetch projects from API
  const fetchProjects = async () => {
    try {
      const response = await getProjects()
      if (response.success && response.data) {
        setProjects(response.data)
      } else {
        console.error("Failed to fetch projects:", response.error)
      }
    } catch (error) {
      console.error("Error fetching projects:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  useEffect(() => {
    // Animate projects container on mount
    if (projectsRef.current && currentProjects.length > 0) {
      gsap.fromTo(
        projectsRef.current.children,
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
        }
      )
    }
  }, [currentProjects])

  const handleDeleteProject = async (projectId: string) => {
    try {
      const response = await deleteProject(projectId)
      if (response.success) {
        // Remove the project from the local state
        setProjects((prevProjects) =>
          prevProjects.filter((p) => p.id !== projectId)
        )
        console.log("Project deleted successfully")
      } else {
        console.error("Failed to delete project:", response.error)
      }
    } catch (error) {
      console.error("Error deleting project:", error)
    }
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <DashboardLayout>
      <div className="w-full flex-1 p-6 flex flex-col">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            <GlowText glowColor="purple" intensity="medium">
              My Projects
            </GlowText>
          </h1>
          <p className="text-muted-foreground">
            Manage and validate your SaaS ideas
          </p>
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mystic-purple mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading projects...</p>
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <NotFound
              onCreateProject={() => {
                // Refresh projects after modal is closed
                setTimeout(() => {
                  fetchProjects()
                }, 1000)
              }}
            />
          </div>
        ) : (
          <>
            <div
              ref={projectsRef}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {currentProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onDelete={handleDeleteProject}
                />
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </DashboardLayout>
  )
}
