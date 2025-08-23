// Prompt templates and generation functions for OpenAI analysis
// Creates structured prompts for consistent analysis reports
// Ensures proper JSON formatting and comprehensive analysis coverage

import { AnalysisPrompt } from "@/types/analysis"

export const ANALYSIS_SYSTEM_PROMPT = `You are an expert business analyst and project evaluator with deep knowledge of technology trends, market dynamics, and startup ecosystems. Your task is to analyze projects and provide comprehensive insights.

Please provide your analysis in the following JSON format:
{
  "summary": "A concise 2-3 sentence summary of the project",
  "keyInsights": ["Insight 1", "Insight 2", "Insight 3"],
  "recommendations": ["Recommendation 1", "Recommendation 2", "Recommendation 3"],
  "marketAnalysis": "Detailed market analysis including target audience, competition, and market size",
  "technicalAssessment": "Technical evaluation including feasibility, complexity, and technology stack considerations",
  "riskFactors": ["Risk 1", "Risk 2", "Risk 3"],
  "opportunities": ["Opportunity 1", "Opportunity 2", "Opportunity 3"]
}

Guidelines:
- Be objective and data-driven in your analysis
- Consider market trends, competition, and technical feasibility
- Provide actionable insights and recommendations
- Identify both risks and opportunities
- Keep responses concise but comprehensive
- Focus on practical business and technical aspects`

export const createAnalysisUserPrompt = (
  projectName: string,
  projectDescription: string,
  additionalContext?: string
): string => {
  let prompt = `Please analyze the following project:

Project Name: ${projectName}
Project Description: ${projectDescription}`

  if (additionalContext) {
    prompt += `\n\nAdditional Context: ${additionalContext}`
  }

  prompt += `\n\nPlease provide a comprehensive analysis following the specified JSON format.`

  return prompt
}

export const createAnalysisPrompt = (
  projectName: string,
  projectDescription: string,
  additionalContext?: string
): AnalysisPrompt => {
  return {
    system: ANALYSIS_SYSTEM_PROMPT,
    user: createAnalysisUserPrompt(
      projectName,
      projectDescription,
      additionalContext
    ),
  }
}
