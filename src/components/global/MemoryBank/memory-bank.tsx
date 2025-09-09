"use client"

import React from "react"
import { Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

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
  const [copied, setCopied] = React.useState(false)
  const timeoutRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleCopy = async () => {
    console.log("Copying text:", placeholder)
    try {
      await navigator.clipboard.writeText(placeholder)
      setCopied(true)
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Failed to copy text:", error)
    }
  }

  return (
    <div className="flex-1 flex flex-col max-w-4xl w-full mx-auto p-4">
      <div className="flex items-center justify-end mb-2">
        <Button
          type="button"
          onClick={() => handleCopy()}
          className={`
            flex items-center px-3 py-1.5 text-sm font-medium rounded-md border transition-all duration-200
            ${
              copied
                ? "border-green-500 text-green-600 bg-green-50 hover:bg-green-100"
                : "border-gray-300 text-gray-700 bg-white hover:bg-gray-50"
            }
          `}
        >
          {copied ? (
            <Check size={16} className="mr-2" />
          ) : (
            <Copy size={16} className="mr-2" />
          )}
          <span>{copied ? "Copied!" : "Copy"}</span>
        </Button>
      </div>
      <div className="min-h-80 bg-gray-800 border border-gray-300 rounded-md p-4 text-white overflow-auto shadow-inner">
        <pre className="whitespace-pre-wrap font-mono text-sm leading-6">
          {placeholder}
        </pre>
      </div>
    </div>
  )
}
