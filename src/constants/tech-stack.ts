import {
  Code,
  Database,
  Globe,
  Shield,
  Zap,
  Cloud,
  Smartphone,
  Monitor,
  Server,
  Cpu,
  Layers,
  Palette,
  LucideIcon,
} from "lucide-react"

export interface TechStackItem {
  name: string
  icon: LucideIcon
  category: string
  color: "purple" | "indigo" | "teal" | "emerald" | "blue" | "red"
}

// Map common tech stack items to icons
export const getTechStackIcon = (techName: string): LucideIcon => {
  const lowerTech = techName.toLowerCase()

  if (
    lowerTech.includes("react") ||
    lowerTech.includes("next") ||
    lowerTech.includes("vue") ||
    lowerTech.includes("angular")
  ) {
    return Code
  }
  if (
    lowerTech.includes("node") ||
    lowerTech.includes("express") ||
    lowerTech.includes("fastapi") ||
    lowerTech.includes("django")
  ) {
    return Server
  }
  if (
    lowerTech.includes("postgres") ||
    lowerTech.includes("mysql") ||
    lowerTech.includes("mongodb") ||
    lowerTech.includes("redis")
  ) {
    return Database
  }
  if (
    lowerTech.includes("aws") ||
    lowerTech.includes("azure") ||
    lowerTech.includes("gcp") ||
    lowerTech.includes("vercel")
  ) {
    return Cloud
  }
  if (
    lowerTech.includes("docker") ||
    lowerTech.includes("kubernetes") ||
    lowerTech.includes("terraform")
  ) {
    return Layers
  }
  if (
    lowerTech.includes("typescript") ||
    lowerTech.includes("javascript") ||
    lowerTech.includes("python") ||
    lowerTech.includes("go")
  ) {
    return Cpu
  }
  if (
    lowerTech.includes("tailwind") ||
    lowerTech.includes("css") ||
    lowerTech.includes("sass") ||
    lowerTech.includes("styled")
  ) {
    return Palette
  }
  if (
    lowerTech.includes("mobile") ||
    lowerTech.includes("react native") ||
    lowerTech.includes("flutter")
  ) {
    return Smartphone
  }
  if (
    lowerTech.includes("web") ||
    lowerTech.includes("api") ||
    lowerTech.includes("rest")
  ) {
    return Globe
  }
  if (
    lowerTech.includes("auth") ||
    lowerTech.includes("jwt") ||
    lowerTech.includes("oauth")
  ) {
    return Shield
  }
  if (
    lowerTech.includes("cache") ||
    lowerTech.includes("cdn") ||
    lowerTech.includes("performance")
  ) {
    return Zap
  }

  return Monitor
}

export const getTechStackColor = (
  index: number
): "purple" | "indigo" | "teal" | "emerald" | "blue" | "red" => {
  const colors: ("purple" | "indigo" | "teal" | "emerald" | "blue" | "red")[] =
    ["purple", "indigo", "teal", "emerald", "blue", "red"]
  return colors[index % colors.length]
}

export const getTechStackItems = (
  techStack:
    | Record<string, { suggestions: string[]; reasoning: string }>
    | string[]
): TechStackItem[] => {
  // Handle new complex structure
  if (typeof techStack === "object" && !Array.isArray(techStack)) {
    const items: TechStackItem[] = []
    let index = 0

    Object.entries(techStack).forEach(([category, data]) => {
      data.suggestions.forEach((tech) => {
        items.push({
          name: tech,
          icon: getTechStackIcon(tech),
          category: category.charAt(0).toUpperCase() + category.slice(1),
          color: getTechStackColor(index++),
        })
      })
    })

    return items
  }

  // Handle old string array structure (fallback)
  return (techStack as string[]).map((tech, index) => ({
    name: tech,
    icon: getTechStackIcon(tech),
    category: getTechCategory(tech),
    color: getTechStackColor(index),
  }))
}

const getTechCategory = (techName: string): string => {
  const lowerTech = techName.toLowerCase()

  if (
    lowerTech.includes("react") ||
    lowerTech.includes("next") ||
    lowerTech.includes("vue") ||
    lowerTech.includes("angular") ||
    lowerTech.includes("html") ||
    lowerTech.includes("css")
  ) {
    return "Frontend"
  }
  if (
    lowerTech.includes("node") ||
    lowerTech.includes("express") ||
    lowerTech.includes("fastapi") ||
    lowerTech.includes("django") ||
    lowerTech.includes("nest") ||
    lowerTech.includes("api")
  ) {
    return "Backend"
  }
  if (
    lowerTech.includes("postgres") ||
    lowerTech.includes("mysql") ||
    lowerTech.includes("mongodb") ||
    lowerTech.includes("redis") ||
    lowerTech.includes("supabase") ||
    lowerTech.includes("prisma")
  ) {
    return "Database"
  }
  if (
    lowerTech.includes("aws") ||
    lowerTech.includes("azure") ||
    lowerTech.includes("gcp") ||
    lowerTech.includes("vercel") ||
    lowerTech.includes("netlify")
  ) {
    return "Cloud"
  }
  if (
    lowerTech.includes("docker") ||
    lowerTech.includes("kubernetes") ||
    lowerTech.includes("terraform") ||
    lowerTech.includes("ci/cd")
  ) {
    return "DevOps"
  }
  if (
    lowerTech.includes("typescript") ||
    lowerTech.includes("javascript") ||
    lowerTech.includes("python") ||
    lowerTech.includes("go") ||
    lowerTech.includes("java")
  ) {
    return "Language"
  }
  if (
    lowerTech.includes("tailwind") ||
    lowerTech.includes("sass") ||
    lowerTech.includes("styled") ||
    lowerTech.includes("chakra")
  ) {
    return "Styling"
  }
  if (
    lowerTech.includes("openai") ||
    lowerTech.includes("gpt") ||
    lowerTech.includes("claude") ||
    lowerTech.includes("ai") ||
    lowerTech.includes("langchain")
  ) {
    return "AI/ML"
  }
  if (
    lowerTech.includes("auth") ||
    lowerTech.includes("jwt") ||
    lowerTech.includes("oauth") ||
    lowerTech.includes("supabase")
  ) {
    return "Security"
  }
  if (
    lowerTech.includes("posthog") ||
    lowerTech.includes("analytics") ||
    lowerTech.includes("mixpanel") ||
    lowerTech.includes("amplitude")
  ) {
    return "Analytics"
  }
  if (
    lowerTech.includes("n8n") ||
    lowerTech.includes("airbyte") ||
    lowerTech.includes("zapier") ||
    lowerTech.includes("integrations")
  ) {
    return "Integrations"
  }

  return "Other"
}
