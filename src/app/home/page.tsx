'use client';

import React, { useState, useEffect, useRef } from 'react';
import GlowText from '@/components/ui/glow-text';
import NotFound from '@/components/global/not-found/not-found';
import DashboardLayout from '@/components/ui/dashboard-layout';
import ProjectCard from '@/components/ui/project-card';
import Pagination from '@/components/ui/pagination';
import { gsap } from 'gsap';
import { TEMPORARY_PROJECTS, ProjectData } from '@/constants/projects';

const ITEMS_PER_PAGE = 8;

export default function HomePage() {
  const [projects, setProjects] = useState<ProjectData[]>(TEMPORARY_PROJECTS);
  const [currentPage, setCurrentPage] = useState(1);
  const projectsRef = useRef<HTMLDivElement>(null);

  // Calculate pagination
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProjects = projects.slice(startIndex, endIndex);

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
    // Move project to trash
    const projectToDelete = projects.find(p => p.id === projectId);
    if (projectToDelete) {
      const trashedProject = {
        ...projectToDelete,
        isDeleted: true,
        deletedAt: new Date()
      };
      
      // Save to trash in localStorage
      const existingTrash = JSON.parse(localStorage.getItem('betabae_trashed_projects') || '[]');
      localStorage.setItem('betabae_trashed_projects', JSON.stringify([...existingTrash, trashedProject]));
      
      // Remove from current projects
      setProjects(prev => prev.filter(p => p.id !== projectId));
      
      // Reset to first page if current page becomes empty
      const newTotalPages = Math.ceil((projects.length - 1) / ITEMS_PER_PAGE);
      if (currentPage > newTotalPages && newTotalPages > 0) {
        setCurrentPage(newTotalPages);
      }
    }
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
            <GlowText glowColor="purple" intensity="medium">
              My Projects
            </GlowText>
          </h1>
          <p className="text-muted-foreground">
            Manage and validate your SaaS ideas
          </p>
        </div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <NotFound onCreateProject={() => window.location.reload()} />
          </div>
        ) : (
          <>
            <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
  );
}
