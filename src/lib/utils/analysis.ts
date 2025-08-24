import { Improvement } from "@/types/analysis-report"

// Utility functions for parsing and processing analysis data

export const parseScore = (scoreString: string): number => {
  const match = scoreString.match(/^(\d+)(?:\/10)?[:\-\s]/)
  const result = match ? parseInt(match[1]) : 0
  return result
}

export const parseDescription = (scoreString: string): string => {
  const colonIndex = scoreString.indexOf(":")
  const dashIndex = scoreString.indexOf(" - ")

  let result: string
  if (colonIndex !== -1) {
    result = scoreString.substring(colonIndex + 1).trim()
  } else if (dashIndex !== -1) {
    result = scoreString.substring(dashIndex + 3).trim()
  } else {
    result = scoreString
  }

  return result
}

export const calculateAverageScore = (scores: number[]): number => {
  if (scores.length === 0) return 0
  return scores.reduce((sum, score) => sum + score, 0) / scores.length
}

export function transformStringImprovementsToStructured(
  improvements: string[] | Record<string, string[]>
): Improvement[] {
  if (!improvements) {
    return []
  }

  // Handle the new object structure from AI
  if (typeof improvements === 'object' && !Array.isArray(improvements)) {
    const result: Improvement[] = []
    
    Object.entries(improvements).forEach(([category, improvementList]) => {
      if (Array.isArray(improvementList)) {
        improvementList.forEach((improvement, index) => {
          result.push({
            id: `${category}-${index}`,
            title: getTitleFromCategory(category),
            description: improvement,
            category: mapCategoryKey(category),
            priority: 'medium', // Default priority
            impact: 'medium', // Default impact
            effort: 'medium', // Default effort
            reasoning: `This improvement addresses ${category.replace(/([A-Z])/g, ' $1').toLowerCase()} to enhance the project's success.`,
          })
        })
      }
    })
    
    return result
  }

  // Handle the old string array structure (backward compatibility)
  if (Array.isArray(improvements)) {
    return improvements.map((improvement, index) => ({
      id: `improvement-${index}`,
      title: improvement.split('.')[0] || improvement.substring(0, 50) + '...',
      description: improvement,
      category: getCategoryFromImprovement(improvement),
      priority: 'medium',
      impact: 'medium',
      effort: 'medium',
      reasoning: `This improvement addresses key areas for enhancing the project's success and market positioning.`,
    }))
  }

  return []
}

function getTitleFromCategory(category: string): string {
  const titles: Record<string, string> = {
    'uniquenessBoosts': 'Uniqueness & Differentiation',
    'stickinessEnhancers': 'User Retention & Engagement',
    'growthAccelerators': 'Growth & Market Expansion',
    'pricingOptimizers': 'Pricing & Value Optimization',
    'upsellOpportunities': 'Upsell & Revenue Growth',
    'buyingPowerAlignment': 'Customer Budget Alignment'
  }
  return titles[category] || category.replace(/([A-Z])/g, ' $1').trim()
}

function mapCategoryKey(category: string): Improvement['category'] {
  const categoryMap: Record<string, Improvement['category']> = {
    'uniquenessBoosts': 'feature',
    'stickinessEnhancers': 'user-experience',
    'growthAccelerators': 'marketing',
    'pricingOptimizers': 'monetization',
    'upsellOpportunities': 'business',
    'buyingPowerAlignment': 'business'
  }
  return categoryMap[category] || 'feature'
}

function getCategoryFromImprovement(improvement: string): Improvement['category'] {
  const lowerImprovement = improvement.toLowerCase()
  
  if (lowerImprovement.includes('feature') || lowerImprovement.includes('product') || lowerImprovement.includes('functionality')) {
    return 'feature'
  } else if (lowerImprovement.includes('technical') || lowerImprovement.includes('technology') || lowerImprovement.includes('architecture')) {
    return 'technical'
  } else if (lowerImprovement.includes('business') || lowerImprovement.includes('market') || lowerImprovement.includes('strategy')) {
    return 'business'
  } else if (lowerImprovement.includes('user') || lowerImprovement.includes('experience') || lowerImprovement.includes('interface')) {
    return 'user-experience'
  } else if (lowerImprovement.includes('marketing') || lowerImprovement.includes('growth') || lowerImprovement.includes('acquisition')) {
    return 'marketing'
  } else if (lowerImprovement.includes('pricing') || lowerImprovement.includes('revenue') || lowerImprovement.includes('monetization')) {
    return 'monetization'
  }
  
  return 'feature' // default
}

function getPriorityFromImprovement(improvement: string): Improvement['priority'] {
  const lowerImprovement = improvement.toLowerCase()
  
  if (lowerImprovement.includes('critical') || lowerImprovement.includes('urgent') || lowerImprovement.includes('immediate')) {
    return 'critical'
  } else if (lowerImprovement.includes('high') || lowerImprovement.includes('important') || lowerImprovement.includes('key')) {
    return 'high'
  } else if (lowerImprovement.includes('medium') || lowerImprovement.includes('moderate')) {
    return 'medium'
  }
  
  return 'medium' // default
}

function getImpactFromImprovement(improvement: string): Improvement['impact'] {
  const lowerImprovement = improvement.toLowerCase()
  
  if (lowerImprovement.includes('significant') || lowerImprovement.includes('major') || lowerImprovement.includes('transform')) {
    return 'high'
  } else if (lowerImprovement.includes('moderate') || lowerImprovement.includes('noticeable')) {
    return 'medium'
  }
  
  return 'medium' // default
}

function getEffortFromImprovement(improvement: string): Improvement['effort'] {
  const lowerImprovement = improvement.toLowerCase()
  
  if (lowerImprovement.includes('simple') || lowerImprovement.includes('quick') || lowerImprovement.includes('easy')) {
    return 'low'
  } else if (lowerImprovement.includes('complex') || lowerImprovement.includes('difficult') || lowerImprovement.includes('challenging')) {
    return 'high'
  }
  
  return 'medium' // default
}
