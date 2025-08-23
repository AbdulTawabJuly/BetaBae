"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Plus, FolderOpen, Trash2, LoaderPinwheel } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import MysticBackground from "@/components/ui/mystic-background"
import FloatingParticles from "@/components/ui/floating-particles"
import MysticalLogo from "@/components/ui/mystical-logo"
import GlowText from "@/components/ui/glow-text"
import { Sparkles } from "lucide-react"
import { createProject, analyzeProject, createAnalysisReport } from "@/lib/api"
import { CreateProjectRequest } from "@/types/project"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [projectName, setProjectName] = useState("")
  const [projectDescription, setProjectDescription] = useState("")
  const [isCreating, setIsCreating] = useState(false)
  const [creationStatus, setCreationStatus] = useState("")
  const [showLoader, setShowLoader] = useState(true)

  // Function to trigger analysis and store in database
  const triggerAnalysis = async (
    projectName: string,
    projectDescription: string,
    projectId: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      console.log("🚀 TRIGGERING ANALYSIS:", {
        timestamp: new Date().toISOString(),
        projectId,
        projectName,
        projectDescription: projectDescription.substring(0, 50) + "...",
      })

      const analysisData = {
        projectName,
        projectDescription,
        model: "GPT_5" as const,
      }

      const result = await analyzeProject(analysisData)

      if (result.success && result.data) {
        console.log("✅ ANALYSIS COMPLETED:", {
          timestamp: new Date().toISOString(),
          projectId,
          success: true,
        })

        // Store analysis report in database
        console.log("💾 STORING ANALYSIS REPORT IN DATABASE...")
        setCreationStatus("Storing analysis report...")

        const reportData = {
          userId: "temp_user_id", // TODO: Replace with actual user ID when auth is implemented
          projectId: projectId,
          projectName: projectName,
          projectDescription: projectDescription,
          analysis: result.data.analysis,
          metadata: result.data.metadata,
        }

        const dbResult = await createAnalysisReport(reportData)

        if (dbResult.success) {
          console.log("✅ ANALYSIS REPORT STORED:", {
            timestamp: new Date().toISOString(),
            reportId: dbResult.data?.id,
            projectId,
          })
          return { success: true }
        } else {
          console.error("❌ FAILED TO STORE ANALYSIS REPORT:", dbResult.error)
          return { success: false, error: dbResult.error }
        }
      } else {
        console.error("❌ ANALYSIS FAILED:", {
          timestamp: new Date().toISOString(),
          projectId,
          error: result.error,
        })
        return { success: false, error: result.error }
      }
    } catch (error) {
      console.error("❌ Error triggering analysis:", error)
      return { success: false, error: "Analysis failed" }
    }
  }

  const handleCreateProject = async () => {
    if (projectName.trim() && projectDescription.trim()) {
      setIsCreating(true)
      setShowLoader(true)
      setCreationStatus("Creating project...")

      try {
        const projectData: CreateProjectRequest = {
          name: projectName.trim(),
          description: projectDescription.trim(),
        }

        const response = await createProject(projectData)
        console.log("🆕 NEW PROJECT CREATED:", {
          timestamp: new Date().toISOString(),
          projectId: response.data?.id,
          projectName: projectData.name,
          success: response.success,
        })

        if (response.data) {
          // Wait for both project creation AND analysis completion
          console.log("🔄 WAITING FOR ANALYSIS COMPLETION...")
          setCreationStatus("Generating AI analysis...")

          const analysisResult = await triggerAnalysis(
            projectName.trim(),
            projectDescription.trim(),
            response.data.id
          )

          if (analysisResult.success) {
            console.log("✅ BOTH PROJECT AND ANALYSIS COMPLETED SUCCESSFULLY!")
            setCreationStatus("Complete! Redirecting...")

            // Reset form
            setProjectName("")
            setProjectDescription("")
            setIsModalOpen(false)

            // Navigate to the new project page
            router.push(`/project/${response.data.id}`)
          } else {
            console.error("❌ ANALYSIS FAILED:", analysisResult.error)
            setCreationStatus("Analysis failed. Please try again.")
            // Don't navigate if analysis failed
            // You could show an error message to the user here
          }
        } else {
          console.error("Failed to create project:", response.error)
          // You could add a toast notification here
        }
      } catch (error) {
        console.error("Error creating project:", error)
        // You could add a toast notification here
      } finally {
        setIsCreating(false)
        setCreationStatus("")
        setShowLoader(false)
      }
    }
  }

  const menuItems = [
    {
      title: "My Projects",
      icon: FolderOpen,
      href: "/home",
      isActive: pathname === "/home",
    },
    {
      title: "Trash",
      icon: Trash2,
      href: "/trash",
      isActive: pathname === "/trash",
    },
  ]

  return (
    <SidebarProvider>
      <div className="h-screen w-full relative overflow-hidden flex">
        <MysticBackground />
        <FloatingParticles />

        {/* Sidebar */}
        <Sidebar
          className="relative z-20 border-r border-border/50 bg-card/80 backdrop-blur-xl h-screen"
          collapsible="icon"
        >
          <SidebarHeader className="p-6 border-b border-border/50">
            <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
              <MysticalLogo className="w-10 h-10 shrink-0" />
              <div className="group-data-[collapsible=icon]:hidden">
                <h2 className="font-bold text-lg">
                  <GlowText glowColor="purple" intensity="medium">
                    BetaBae
                  </GlowText>
                </h2>
                <p className="text-xs text-muted-foreground">
                  AI SaaS validator
                </p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="p-4 group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:items-center flex-1">
            <SidebarMenu className="group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:gap-2">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={item.isActive}
                    className={`w-full justify-start gap-3 group-data-[collapsible=icon]:!justify-center group-data-[collapsible=icon]:!w-10 group-data-[collapsible=icon]:!h-10 group-data-[collapsible=icon]:!p-0 ${
                      item.isActive
                        ? "bg-mystic-purple/40 text-mystic-purple border border-mystic-purple/60 shadow-lg shadow-mystic-purple/20"
                        : "hover:bg-mystic-purple/20 hover:text-mystic-purple hover:border hover:border-mystic-purple/50"
                    }`}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">
                        {item.title}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>

        {/* Main Content Area */}
        <div className="flex-1 relative flex flex-col min-w-0 h-screen overflow-hidden">
          {/* Top Bar */}
          <header className="relative z-20 p-4 border-b border-border/50 bg-card/80 backdrop-blur-xl flex items-center justify-between w-full shrink-0">
            <SidebarTrigger />

            {/* Create Project Button */}
            <div className="ml-auto">
              {pathname !== "/trash" && (
                <Dialog
                  open={isModalOpen}
                  onOpenChange={isCreating ? undefined : setIsModalOpen}
                >
                  <DialogTrigger asChild>
                    <Button
                      size="default"
                      className="bg-gradient-to-r from-mystic-purple to-mystic-indigo hover:from-mystic-indigo hover:to-mystic-purple transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-mystic-purple/50"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Create Project
                    </Button>
                  </DialogTrigger>

                  <DialogContent
                    className={`transition-all duration-700 ease-in-out bg-card/95 backdrop-blur-xl border-2 border-mystic-purple/30 shadow-2xl ${
                      showLoader ? "sm:max-w-4xl h-[32rem]" : "sm:max-w-lg"
                    } ${isCreating ? "[&>button]:hidden" : ""}`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-mystic-purple/10 via-transparent to-mystic-indigo/10 rounded-lg" />

                    <DialogHeader className="relative z-10">
                      <DialogTitle className="text-2xl text-center mb-2">
                        <GlowText glowColor="purple" intensity="medium">
                          {showLoader
                            ? "Generating Your Report"
                            : "Create New Project"}
                        </GlowText>
                      </DialogTitle>
                      <DialogDescription className="text-center text-muted-foreground">
                        {showLoader ? (
                          <div className="flex items-center justify-center">
                            <LoaderPinwheel className="animate-spin" />
                          </div>
                        ) : (
                          "Give your SaaS idea a name and describe your vision"
                        )}
                      </DialogDescription>
                    </DialogHeader>

                    <div
                      className={`relative z-10 space-y-8 pt-6 pb-2 transition-all duration-500 ${
                        showLoader ? "blur-sm opacity-50" : ""
                      }`}
                    >
                      <div className="space-y-2">
                        <Label
                          htmlFor="project-name"
                          className="text-sm font-medium"
                        >
                          Project Name
                        </Label>
                        <Input
                          id="project-name"
                          placeholder="e.g., TaskMaster Pro"
                          value={projectName}
                          onChange={(e) => setProjectName(e.target.value)}
                          className="bg-background/50 border-border/70 focus:border-mystic-purple/50 focus:ring-mystic-purple/20"
                          disabled={showLoader}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="project-description"
                          className="text-sm font-medium"
                        >
                          Project Description
                        </Label>
                        <Textarea
                          id="project-description"
                          placeholder="Describe your SaaS idea, target audience, and key features..."
                          value={projectDescription}
                          onChange={(e) =>
                            setProjectDescription(e.target.value)
                          }
                          className="bg-background/50 border-border/70 focus:border-mystic-purple/50 focus:ring-mystic-purple/20 min-h-[120px] resize-none"
                          disabled={showLoader}
                        />
                      </div>

                      <Button
                        onClick={handleCreateProject}
                        disabled={
                          !projectName.trim() ||
                          !projectDescription.trim() ||
                          isCreating
                        }
                        className="w-full bg-gradient-to-r from-mystic-emerald to-mystic-teal hover:from-mystic-teal hover:to-mystic-emerald transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-mystic-emerald/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                      >
                        <Sparkles className="mr-2 h-4 w-4" />
                        {isCreating
                          ? creationStatus || "Creating..."
                          : "Get Started"}
                      </Button>
                    </div>

                    {/* Loader Overlay */}
                    {showLoader && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center">
                        <div className="text-center space-y-6">
                          {/* Animated Spinner */}
                          <div className="relative">
                            <div className="w-16 h-16 border-4 border-mystic-purple/20 border-t-mystic-purple rounded-full animate-spin mx-auto"></div>
                            <div
                              className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-mystic-indigo rounded-full animate-spin mx-auto"
                              style={{ animationDelay: "0.5s" }}
                            ></div>
                          </div>

                          {/* Status Text */}
                          <div className="space-y-2">
                            <h3 className="text-xl font-semibold text-mystic-purple">
                              <GlowText glowColor="purple" intensity="medium">
                                Creating Your Project
                              </GlowText>
                            </h3>
                            <p className="text-muted-foreground text-sm">
                              {creationStatus || "Initializing..."}
                            </p>
                          </div>

                          {/* Progress Dots */}
                          <div className="flex justify-center space-x-2">
                            <div className="w-2 h-2 bg-mystic-purple rounded-full animate-pulse"></div>
                            <div
                              className="w-2 h-2 bg-mystic-indigo rounded-full animate-pulse"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-mystic-emerald rounded-full animate-pulse"
                              style={{ animationDelay: "0.4s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </header>

          {/* Page Content */}
          <main className="relative z-10 flex-1 flex flex-col min-h-0 w-full overflow-auto no-scrollbar">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
