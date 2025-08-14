'use client';

import React, { useState, useEffect } from 'react';
import { Trash2, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import GlowText from '@/components/ui/glow-text';
import NotFound from '@/components/global/not-found/not-found';
import DashboardLayout from '@/components/ui/dashboard-layout';

export default function TrashPage() {
  const [trashedProjects, setTrashedProjects] = useState<Array<{id: string, name: string, description: string, deletedAt: Date}>>([]);

  useEffect(() => {
    // Load trashed projects from localStorage
    const savedTrashedProjects = localStorage.getItem('betabae_trashed_projects');
    if (savedTrashedProjects) {
      setTrashedProjects(JSON.parse(savedTrashedProjects));
    }
  }, []);

  return (
    <DashboardLayout>
      <div className="w-full flex-1 p-6 min-h-full flex flex-col">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {trashedProjects.map((project) => (
              <Card 
                key={project.id} 
                className="relative overflow-hidden border-2 border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/95 transition-all duration-500 ease-out group hover:scale-105 cursor-pointer transform-gpu hover:shadow-[0_0_30px_rgba(239,68,68,0.5)] hover:border-red-500/80"
              >
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl flex items-center justify-between">
                    <GlowText glowColor="red" intensity="low">
                      {project.name}
                    </GlowText>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-red-500 transition-colors duration-300" />
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Deleted {new Date(project.deletedAt).toLocaleDateString()}
                  </p>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-muted-foreground line-clamp-3">
                    {project.description}
                  </CardDescription>
                </CardContent>
                
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
