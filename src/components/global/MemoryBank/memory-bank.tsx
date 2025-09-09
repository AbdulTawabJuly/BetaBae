"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Copy } from "lucide-react"

const placeholder = `# Memory Bank Script (Placeholder)

Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

## Sections
- Overview
- Key Entities
- Core Flows
- Edge Cases

### Overview
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

### Key Entities
- User
- Session
- Project
- Analysis

### Core Flows
Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.

### Edge Cases
Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`

export default function MemoryBank() {
  return (
    <div className="flex-1 flex flex-col max-w-4xl w-full mx-auto">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-white/90">Memory Bank</h2>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={async () => {
            await navigator.clipboard.writeText(placeholder)
          }}
        >
          <Copy className="mr-2" /> Copy
        </Button>
      </div>
      <div className="min-h-80 bg-gray-800 border border-white/10 rounded-md p-4 text-white/90 overflow-auto shadow-inner">
        <pre className="whitespace-pre-wrap font-mono text-sm leading-6">
          {placeholder}
        </pre>
      </div>
    </div>
  )
}
