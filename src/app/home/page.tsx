'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Plus, Sparkles, Zap, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import MysticBackground from '@/components/ui/mystic-background';
import FloatingParticles from '@/components/ui/floating-particles';
import GlowText from '@/components/ui/glow-text';
import { gsap } from 'gsap';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [projects, setProjects] = useState<Array<{id: string, name: string, description: string, createdAt: Date}>>([]);
  const quoteRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load projects from localStorage (temporary storage)
    const savedProjects = localStorage.getItem('betabae_projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }

    // Animate quote on load
    if (quoteRef.current) {
      gsap.fromTo(quoteRef.current, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' }
      );
    }

    // Animate projects container
    if (projectsRef.current) {
      gsap.fromTo(projectsRef.current.children, 
        { opacity: 0, y: 20, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8, 
          ease: 'power3.out',
          stagger: 0.2,
          delay: 0.3
        }
      );
    }
  }, []);

  const handleCreateProject = () => {
    if (projectName.trim() && projectDescription.trim()) {
      const newProject = {
        id: Date.now().toString(),
        name: projectName.trim(),
        description: projectDescription.trim(),
        createdAt: new Date()
      };
      
      const updatedProjects = [newProject, ...projects];
      setProjects(updatedProjects);
      localStorage.setItem('betabae_projects', JSON.stringify(updatedProjects));
      
      // Reset form
      setProjectName('');
      setProjectDescription('');
      setIsModalOpen(false);

      // Animate new project card
      setTimeout(() => {
        const newCard = projectsRef.current?.children[0];
        if (newCard) {
          gsap.fromTo(newCard, 
            { opacity: 0, y: -20, scale: 0.8 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
          );
        }
      }, 50);
    }
  };

  const motivationalQuotes = [
    "Every great app started as someone's wild idea. What's yours?",
    "The mystical realm of possibilities awaits your creation.",
    "Transform chaos into code, dreams into reality.",
    "In the storm of innovation, your ideas are the lightning.",
    "Embrace the unknown - that's where magic happens.",
    "Your next breakthrough is one project away."
  ];

  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <MysticBackground />
      <FloatingParticles />
      
      {/* Header Section */}
      <section className="relative z-10 pt-20 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Back to Landing Button */}
          <div className="mb-8">
            <Button 
              variant="ghost" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => window.location.href = '/'}
            >
              ← Back to Landing
            </Button>
          </div>

          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <GlowText glowColor="purple" intensity="high" animated>
                Your Projects
              </GlowText>
            </h1>
            
            {/* Motivational Quote */}
            <div ref={quoteRef} className="max-w-3xl mx-auto mb-8">
              <p className="text-lg md:text-xl text-muted-foreground italic leading-relaxed">
                "{randomQuote}"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="relative z-10 px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* New Project Button */}
          <div className="flex justify-center mb-12">
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-4 bg-gradient-to-r from-mystic-purple to-mystic-indigo hover:from-mystic-indigo hover:to-mystic-purple transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-mystic-purple/50"
                >
                  <Plus className="mr-2 h-5 w-5" />
                  Create New Project
                </Button>
              </DialogTrigger>
              
              <DialogContent className="sm:max-w-md bg-card/95 backdrop-blur-xl border-2 border-mystic-purple/30 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-mystic-purple/10 via-transparent to-mystic-indigo/10 rounded-lg" />
                
                <DialogHeader className="relative z-10">
                  <DialogTitle className="text-2xl text-center mb-2">
                    <GlowText glowColor="purple" intensity="medium">
                      Create New Project
                    </GlowText>
                  </DialogTitle>
                  <DialogDescription className="text-center text-muted-foreground">
                    Give your SaaS idea a name and describe your vision
                  </DialogDescription>
                </DialogHeader>
                
                <div className="relative z-10 space-y-6 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="project-name" className="text-sm font-medium">
                      Project Name
                    </Label>
                    <Input
                      id="project-name"
                      placeholder="e.g., TaskMaster Pro"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      className="bg-background/50 border-border/70 focus:border-mystic-purple/50 focus:ring-mystic-purple/20"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="project-description" className="text-sm font-medium">
                      Project Description
                    </Label>
                    <Textarea
                      id="project-description"
                      placeholder="Describe your SaaS idea, target audience, and key features..."
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      className="bg-background/50 border-border/70 focus:border-mystic-purple/50 focus:ring-mystic-purple/20 min-h-[100px] resize-none"
                    />
                  </div>
                  
                  <Button 
                    onClick={handleCreateProject}
                    disabled={!projectName.trim() || !projectDescription.trim()}
                    className="w-full bg-gradient-to-r from-mystic-emerald to-mystic-teal hover:from-mystic-teal hover:to-mystic-emerald transition-all duration-300 transform hover:scale-[1.02] shadow-xl hover:shadow-mystic-emerald/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Started
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Projects Grid */}
          <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.length === 0 ? (
              <div className="col-span-full text-center py-20">
                <div className="max-w-md mx-auto">
                  <Zap className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                  <h3 className="text-2xl font-semibold mb-4 text-muted-foreground">
                    No Projects Yet
                  </h3>
                  <p className="text-muted-foreground/70 mb-8">
                    Your journey begins with a single idea. Create your first project to start validating your SaaS concepts.
                  </p>
                  <Button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-gradient-to-r from-mystic-purple to-mystic-indigo hover:from-mystic-indigo hover:to-mystic-purple transition-all duration-300 transform hover:scale-105"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Create First Project
                  </Button>
                </div>
              </div>
            ) : (
              projects.map((project) => (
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
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
