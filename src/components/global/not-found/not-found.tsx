'use client';

import { Zap, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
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
        
      </div>
    </div>
  );
}

export default NotFound;
