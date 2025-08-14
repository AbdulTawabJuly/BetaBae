'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import GlowText from '@/components/ui/glow-text';
import NotFound from '@/components/global/not-found/not-found';
import DashboardLayout from '@/components/ui/dashboard-layout';
import { gsap } from 'gsap';

export default function HomePage() {
  const [projects, setProjects] = useState<Array<{id: string, name: string, description: string, createdAt: Date}>>([]);
  const projectsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load projects from localStorage
    const savedProjects = localStorage.getItem('betabae_projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }

    // Animate projects container
    if (projectsRef.current && projects.length > 0) {
      gsap.fromTo(projectsRef.current.children, 
        { opacity: 0, y: 20, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8, 
          ease: 'power3.out',
          stagger: 0.2
        }
      );
    }
  }, [projects]);

  return (
    <DashboardLayout>
      <div className="w-full flex-1 p-6 min-h-full flex flex-col">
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
          <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map((project) => (
              <Card 
                key={project.id} 
                className="relative overflow-hidden border-2 border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/95 transition-all duration-500 ease-out group hover:scale-105 cursor-pointer transform-gpu hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:border-purple-500/80"
              >
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl flex items-center justify-between">
                    <GlowText glowColor="purple" intensity="low">
                      {project.name}
                    </GlowText>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-mystic-purple transition-colors duration-300" />
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Created {new Date(project.createdAt).toLocaleDateString()}
                  </p>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-muted-foreground line-clamp-3">
                    {project.description}
                  </CardDescription>
                </CardContent>
                
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-mystic-purple/10 to-mystic-indigo/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
