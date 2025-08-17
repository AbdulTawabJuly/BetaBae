'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Trash2 } from 'lucide-react';
import GlowText from '@/components/ui/glow-text';
import NotFound from '@/components/global/not-found/not-found';
import DashboardLayout from '@/components/ui/dashboard-layout';
import ProjectCard from '@/components/ui/project-card';
import Pagination from '@/components/ui/pagination';
import { gsap } from 'gsap';
import { Project } from '@/types/project';

const ITEMS_PER_PAGE = 8;

export default function TrashPage() {
  const [trashedProjects, setTrashedProjects] = useState<Project[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const projectsRef = useRef<HTMLDivElement>(null);

  // Calculate pagination
  const totalPages = Math.ceil(trashedProjects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProjects = trashedProjects.slice(startIndex, endIndex);

  useEffect(() => {
    // For now, set loading to false since we don't have trash functionality yet
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Animate projects container on mount
    if (projectsRef.current && currentProjects.length > 0) {
      gsap.fromTo(projectsRef.current.children, 
        { opacity: 0, y: 20, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8, 
          ease: 'power3.out',
          stagger: 0.1
        }
      );
    }
  }, [currentProjects]);

  const handleDeleteProject = (projectId: string) => {
    console.log("Project Deleted")
  };

  const handleRecoverProject = (projectId: string) => {
   console.log("Project Recovered")
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <DashboardLayout>
      <div className="w-full flex-1 p-6 flex flex-col">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            <GlowText glowColor="red" intensity="medium">
              <Trash2 className="inline mr-3 h-8 w-8" />
              Trash
            </GlowText>
          </h1>
          <p className="text-muted-foreground">
            Deleted projects are stored here temporarily
          </p>
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading trash...</p>
            </div>
          </div>
        ) : trashedProjects.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <NotFound />
          </div>
        ) : (
          <>
            <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {currentProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isTrash={true}
                  onDelete={handleDeleteProject}
                  onRecover={handleRecoverProject}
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
  );
}
