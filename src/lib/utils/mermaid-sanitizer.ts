/**
 * Utility functions for sanitizing and fixing Mermaid diagram syntax
 * Handles common issues that might arise from AI-generated diagrams
 */

/**
 * Sanitizes and fixes common Mermaid syntax issues
 * @param diagram The Mermaid diagram string to sanitize
 * @returns The sanitized diagram string
 */
export function sanitizeMermaidDiagram(diagram: string): string {
  if (!diagram) return diagram

  let sanitized = diagram

  // Fix common issues with AI-generated Mermaid diagrams

  // 1. Ensure proper flowchart declaration
  if (!sanitized.trim().startsWith("flowchart")) {
    sanitized = sanitized.replace(/^graph\s+(TD|LR|RL|BT)/i, "flowchart $1")
  }

  // 2. Fix node definitions with spaces in labels
  sanitized = sanitized.replace(/(\w+)\[([^\]]+)\s+(\w+)\]/g, '$1["$2 $3"]')

  // 3. Fix edge definitions with incorrect syntax
  sanitized = sanitized.replace(/(\w+)\s+-->\s+(\w+)/g, "$1 --> $2")
  sanitized = sanitized.replace(/(\w+)\s+-\.->\s+(\w+)/g, "$1 -.-> $2")
  sanitized = sanitized.replace(/(\w+)\s+==>\s+(\w+)/g, "$1 ==> $2")

  // 4. Fix subgraph syntax
  // Handle subgraph with ID containing underscores/spaces and label
  sanitized = sanitized.replace(
    /subgraph\s+([a-zA-Z0-9_]+)\s+"([^"]+)"/g,
    (match, id, label) => {
      // Clean the ID to be alphanumeric only
      const cleanId = id.replace(/[^a-zA-Z0-9]/g, '')
      return `subgraph ${cleanId}["${label}"]`
    }
  )
  
  // Handle subgraph with just label in quotes
  sanitized = sanitized.replace(
    /subgraph\s+"([^"]+)"/g,
    (match, label) => {
      // Create a clean ID from the label
      const cleanId = 'sg' + label.replace(/[^a-zA-Z0-9]/g, '').substring(0, 8)
      return `subgraph ${cleanId}["${label}"]`
    }
  )
  
  // Handle subgraph with ID but no quotes around label
  sanitized = sanitized.replace(
    /subgraph\s+([a-zA-Z0-9_]+)\s+([^"\n\[]+)/g,
    (match, id, label) => {
      const cleanId = id.replace(/[^a-zA-Z0-9]/g, '')
      const cleanLabel = label.trim()
      return `subgraph ${cleanId}["${cleanLabel}"]`
    }
  )
  
  // Fix subgraph endings
  sanitized = sanitized.replace(/(\s+end)(?!\n)/g, "$1\n")

  // 5. Fix class definitions
  sanitized = sanitized.replace(
    /class\s+(\w+)\s+([^\n]+)(?!\n)/g,
    "class $1 $2\n"
  )

  // 6. Ensure all node definitions have proper quotes for complex labels
  const nodeRegex = /(\w+)\[([^\]"]+[^\w\s][^\]"]+)\]/g
  while (nodeRegex.test(sanitized)) {
    sanitized = sanitized.replace(nodeRegex, '$1["$2"]')
  }

  // 7. Fix style definitions
  sanitized = sanitized.replace(
    /style\s+(\w+)\s+fill:([^,\n]+),?/g,
    "style $1 fill:$2"
  )

  // 8. Remove any invalid characters
  sanitized = sanitized.replace(/[^\x20-\x7E\n\r\t]/g, "")

  // 9. Fix quotes in node labels
  sanitized = sanitized.replace(/(\w+)\[(['"])([^\]]+)(['"])\]/g, '$1["$3"]')

  // 10. Fix missing end statements in subgraphs
  let subgraphCount = (sanitized.match(/subgraph/g) || []).length
  let endCount = (sanitized.match(/end\b/g) || []).length

  if (subgraphCount > endCount) {
    for (let i = 0; i < subgraphCount - endCount; i++) {
      sanitized += "\nend"
    }
  }

  // 11. Final aggressive cleanup for problematic subgraph syntax
  // Replace any remaining problematic subgraph declarations
  sanitized = sanitized.replace(
    /subgraph\s+([^\[\n]+?)(?=\n|$)/g,
    (match, content) => {
      const parts = content.trim().split(/\s+/)
      if (parts.length >= 2) {
        const id = parts[0].replace(/[^a-zA-Z0-9]/g, '')
        const label = parts.slice(1).join(' ').replace(/['"]/g, '')
        return `subgraph ${id}["${label}"]`
      }
      return `subgraph ${parts[0].replace(/[^a-zA-Z0-9]/g, '')}["${parts[0]}"]`
    }
  )

  return sanitized
}

/**
 * Validates if a Mermaid diagram string has valid syntax
 * @param diagram The Mermaid diagram string to validate
 * @returns True if valid, false otherwise
 */
export async function validateMermaidDiagram(
  diagram: string
): Promise<boolean> {
  try {
    // Try to parse the diagram using mermaid.js
    // This requires client-side code, so we'll just do basic validation here
    if (!diagram) return false

    // Check for basic syntax elements
    const hasValidStart = /^(flowchart|graph)\s+(TD|LR|RL|BT)/i.test(
      diagram.trim()
    )
    if (!hasValidStart) return false

    // Check for balanced subgraphs
    const subgraphCount = (diagram.match(/subgraph/g) || []).length
    const endCount = (diagram.match(/end\b/g) || []).length
    if (subgraphCount !== endCount) return false

    return true
  } catch (error) {
    console.error("Error validating Mermaid diagram:", error)
    return false
  }
}
