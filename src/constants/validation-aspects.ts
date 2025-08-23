import {
  Sparkles,
  Zap,
  TrendingUp,
  DollarSign,
  Users,
  Rocket,
  LucideIcon,
} from "lucide-react"
import { AnalysisReport } from "@/types/analysis-report"
import { parseScore, parseDescription } from "@/lib/utils/analysis"

export interface ValidationAspect {
  icon: LucideIcon
  title: string
  description: string
  score: number
  color: "purple" | "indigo" | "teal" | "emerald" | "blue"
}

export const getValidationAspects = (analysisReport?: AnalysisReport): ValidationAspect[] => [
  {
    icon: Sparkles,
    title: "Uniqueness",
    description: analysisReport ? parseDescription(analysisReport.uniquenessScore) : "Stand out in crowded markets",
    score: analysisReport ? parseScore(analysisReport.uniquenessScore) : 0,
    color: "purple",
  },
  {
    icon: Zap,
    title: "Stickiness",
    description: analysisReport ? parseDescription(analysisReport.stickinessScore) : "Long-term user retention",
    score: analysisReport ? parseScore(analysisReport.stickinessScore) : 0,
    color: "indigo",
  },
  {
    icon: TrendingUp,
    title: "Growth Trends",
    description: analysisReport ? parseDescription(analysisReport.growthTrendScore) : "Ride emerging waves",
    score: analysisReport ? parseScore(analysisReport.growthTrendScore) : 0,
    color: "teal",
  },
  {
    icon: DollarSign,
    title: "Pricing Potential",
    description: analysisReport ? parseDescription(analysisReport.pricingPotentialScore) : "Sustainable revenue",
    score: analysisReport ? parseScore(analysisReport.pricingPotentialScore) : 0,
    color: "emerald",
  },
  {
    icon: Users,
    title: "Upsell Opportunities",
    description: analysisReport ? parseDescription(analysisReport.upsellPotentialScore) : "Maximize profits",
    score: analysisReport ? parseScore(analysisReport.upsellPotentialScore) : 0,
    color: "blue",
  },
  {
    icon: Rocket,
    title: "Customer Power",
    description: analysisReport ? parseDescription(analysisReport.customerPurchasingPowerScore) : "Ensure affordability",
    score: analysisReport ? parseScore(analysisReport.customerPurchasingPowerScore) : 0,
    color: "purple",
  },
]
