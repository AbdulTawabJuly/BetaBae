'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { MoreHorizontal, Trash2, RefreshCcw, Eye } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import GlowText from '@/components/ui/glow-text';
import { Project, DeletedProject } from '@/types/project';
import { cn } from '@/lib/utils';
import { getProjectIcon } from '@/constants/projects';

interface ProjectCardProps {
  project: Project | DeletedProject;
  isTrash?: boolean;
  onDelete?: (projectId: string) => void;
  onRecover?: (projectId: string) => void;
}

export default function ProjectCard({ 
  project, 
  isTrash = false, 
  onDelete, 
  onRecover 
}: ProjectCardProps) {
  const router = useRouter();
  // Use project ID to consistently assign the same icon to each project
  const IconComponent = getProjectIcon(project.id);
  
  // Truncate description to approximately 3 lines (around 120-150 characters)
  const truncateDescription = (text: string | null, maxLength: number = 60) => {
    if (!text) return 'No description available';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trimEnd() + '...';
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.(project.id);
  };

  const handleRecover = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRecover?.(project.id);
  };

  const handleCardClick = () => {
    if (!isTrash) {
      router.push(`/project/${project.id}`);
    }
  };

  return (
    <Card 
      className={cn(
        "relative overflow-hidden border-2 border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-500 ease-out group cursor-pointer transform-gpu",
        "hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:border-white/30",
        isTrash 
          ? "hover:shadow-[0_0_30px_rgba(239,68,68,0.3)] hover:border-red-500/50" 
          : "hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:border-purple-500/50"
      )}
      onClick={handleCardClick}
    >
      {/* Icon Section */}
      <div className="relative h-24 flex items-center justify-center bg-gradient-to-br from-muted/50 to-muted/20 border-b border-border/30">
        <div className={cn(
          "p-4 rounded-full transition-all duration-300 group-hover:scale-110",
          isTrash 
            ? "bg-red-500/20 text-red-400 group-hover:bg-red-500/30" 
            : "bg-purple-500/20 text-purple-400 group-hover:bg-purple-500/30"
        )}>
          <IconComponent className="h-8 w-8" />
        </div>
        
        {/* Three dots menu */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 w-8 p-0 hover:bg-muted/50"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {isTrash ? (
                <>
                  <DropdownMenuItem 
                    className="hover:bg-green-500 hover:text-white cursor-pointer transition-colors"
                    onClick={handleRecover}
                  >
                    <RefreshCcw className="mr-2 h-4 w-4" />
                    Recover
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="hover:bg-red-500 hover:text-white cursor-pointer transition-colors"
                    onClick={handleDelete}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem 
                    className="hover:bg-blue-500 hover:text-white cursor-pointer transition-colors"
                    onClick={handleCardClick}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="hover:bg-red-500 hover:text-white cursor-pointer transition-colors"
                    onClick={handleDelete}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Content Section */}
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          <GlowText 
            glowColor={isTrash ? "red" : "purple"} 
            intensity="low"
          >
            {project.name}
          </GlowText>
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          {isTrash 
            ? `Deleted ${'deletedAt' in project ? new Date(project.deletedAt).toLocaleDateString() : 'recently'}`
            : `Created ${new Date(project.createdAt).toLocaleDateString()}`
          }
        </p>
      </CardHeader>

      <CardContent>
        <CardDescription className="text-sm text-muted-foreground leading-relaxed min-h-[4rem]">
          {truncateDescription(project.description)}
        </CardDescription>
      </CardContent>

      {/* Hover glow effect */}
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none",
        isTrash 
          ? "bg-gradient-to-br from-red-500/5 to-orange-500/5" 
          : "bg-gradient-to-br from-purple-500/5 to-indigo-500/5"
      )} />
    </Card>
  );
}
