'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Trash2 } from 'lucide-react';
import GlowText from '@/components/ui/glow-text';
import NotFound from '@/components/global/not-found/not-found';
import DashboardLayout from '@/components/ui/dashboard-layout';
import ProjectCard from '@/components/ui/project-card';
import Pagination from '@/components/ui/pagination';
import { gsap } from 'gsap';
import { TRASHED_PROJECTS, ProjectData } from '@/constants/projects';

const ITEMS_PER_PAGE = 8;

export default function TrashPage() {
  const [trashedProjects, setTrashedProjects] = useState<ProjectData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const projectsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load trashed projects from localStorage and merge with temporary data
    const savedTrashedProjects = localStorage.getItem('betabae_trashed_projects');
    const localTrash = savedTrashedProjects ? JSON.parse(savedTrashedProjects) : [];
    const combinedTrash = [...TRASHED_PROJECTS, ...localTrash];
    setTrashedProjects(combinedTrash);
  }, []);

  // Calculate pagination
  const totalPages = Math.ceil(trashedProjects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProjects = trashedProjects.slice(startIndex, endIndex);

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
    // Permanently delete project
    setTrashedProjects(prev => prev.filter(p => p.id !== projectId));
    
    // Update localStorage
    const updatedTrash = trashedProjects.filter(p => p.id !== projectId && !TRASHED_PROJECTS.some(tp => tp.id === p.id));
    localStorage.setItem('betabae_trashed_projects', JSON.stringify(updatedTrash));
    
    // Reset to first page if current page becomes empty
    const newTotalPages = Math.ceil((trashedProjects.length - 1) / ITEMS_PER_PAGE);
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(newTotalPages);
    }
  };

  const handleRecoverProject = (projectId: string) => {
    // Move project back to active projects
    const projectToRecover = trashedProjects.find(p => p.id === projectId);
    if (projectToRecover) {
      const recoveredProject = {
        ...projectToRecover,
        isDeleted: false,
        deletedAt: undefined
      };
      
      // Add back to main projects in localStorage
      const existingProjects = JSON.parse(localStorage.getItem('betabae_projects') || '[]');
      localStorage.setItem('betabae_projects', JSON.stringify([...existingProjects, recoveredProject]));
      
      // Remove from trash
      setTrashedProjects(prev => prev.filter(p => p.id !== projectId));
      
      // Update trash localStorage
      const updatedTrash = trashedProjects.filter(p => p.id !== projectId && !TRASHED_PROJECTS.some(tp => tp.id === p.id));
      localStorage.setItem('betabae_trashed_projects', JSON.stringify(updatedTrash));
      
      // Reset to first page if current page becomes empty
      const newTotalPages = Math.ceil((trashedProjects.length - 1) / ITEMS_PER_PAGE);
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
        {trashedProjects.length === 0 ? (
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
