'use client';

import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  onCreateProject?: () => void;
};

function NotFound({ className, onCreateProject }: Props) {
  return (
    <div className={cn("flex items-center justify-center min-h-[60vh] px-6", className)}>
      <div className="text-center max-w-md">
        <div className="mb-8">
          <Zap className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
        </div>
        
        <h3 className="text-2xl font-semibold mb-4 text-muted-foreground">
          No Projects Yet
        </h3>
        
        <p className="text-muted-foreground/70 mb-8 leading-relaxed">
          Your journey begins with a single idea. Create your first project to start validating your SaaS concepts.
        </p>
        
        <button
          onClick={onCreateProject}
          className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-mystic-purple to-mystic-indigo hover:from-mystic-indigo hover:to-mystic-purple text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-mystic-purple/50"
        >
          <Zap className="mr-2 h-4 w-4" />
          Create Your First Project
        </button>
      </div>
    </div>
  );
}

export default NotFound;
