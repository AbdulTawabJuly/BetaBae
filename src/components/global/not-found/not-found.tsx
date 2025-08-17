"use client"

import { Zap, Trash, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"

type Props = {
  className?: string
  onCreateProject?: () => void
}

function NotFound({ className, onCreateProject }: Props) {
  const pathname = usePathname()
  return (
    <div
      className={cn(
        "flex items-center justify-center min-h-[60vh] px-6",
        className
      )}
    >
      <div className="text-center max-w-md">
        <div className="mb-8">
          {pathname === "/home" ? (
            <Zap className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
          ) : (
            <Trash2 className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
          )}
        </div>

        <h3 className="text-2xl font-semibold mb-4 text-muted-foreground">
          No Projects Yet
        </h3>

        {pathname === "/home" ? (
          <p className="text-muted-foreground/70 mb-8 leading-relaxed">
            Your journey begins with a single idea. Create your first project to
            start validating your SaaS concepts.
          </p>
        ) : (
          <p className="text-muted-foreground/70 mb-8 leading-relaxed">
            Your trash is currently empty. Deleted projects will appear here
            until they are permanently removed.{" "}
          </p>
        )}
      </div>
    </div>
  )
}

export default NotFound
