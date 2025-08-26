"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { TrendingUp, TrendingDown, DollarSign, Users } from "lucide-react"
import { Competitor } from "@/types/analysis-report"

interface CompetitorsSectionProps {
  competitors: Competitor[]
}

export default function CompetitorsSection({ competitors }: CompetitorsSectionProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Market Competitors
        </h2>
        <p className="text-muted-foreground mt-2">
          Analysis of key competitors in your market space
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {competitors.map((competitor, index) => (
          <Card key={competitor.name} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
            
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Users className="h-5 w-5 text-purple-500" />
                {competitor.name}
              </CardTitle>
            </CardHeader>

            <CardContent className="relative z-10 space-y-4">
              {/* Description */}
              <div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {competitor.description}
                </p>
              </div>

              <Separator />

              {/* Pricing */}
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium">Pricing:</span>
                <Badge variant="secondary" className="text-xs">
                  {competitor.pricing}
                </Badge>
              </div>

              {/* Strengths */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm font-medium text-green-700">Strengths</span>
                </div>
                <div className="space-y-1">
                  {competitor.strengths.map((strength, strengthIndex) => (
                    <div key={strengthIndex} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {strength}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weaknesses */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-red-500" />
                  <span className="text-sm font-medium text-red-700">Weaknesses</span>
                </div>
                <div className="space-y-1">
                  {competitor.weaknesses.map((weakness, weaknessIndex) => (
                    <div key={weaknessIndex} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {weakness}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary */}
      <div className="text-center mt-8">
        <p className="text-sm text-muted-foreground">
          Understanding your competitors helps identify opportunities for differentiation and competitive advantages.
        </p>
      </div>
    </div>
  )
}
