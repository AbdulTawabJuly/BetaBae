// Utility functions for parsing and processing analysis data

export const parseScore = (scoreString: string): number => {
  const match = scoreString.match(/^(\d+)\/10:/)
  return match ? parseInt(match[1]) : 0
}

export const parseDescription = (scoreString: string): string => {
  const colonIndex = scoreString.indexOf(':')
  return colonIndex !== -1 ? scoreString.substring(colonIndex + 1).trim() : scoreString
}

export const calculateAverageScore = (scores: number[]): number => {
  if (scores.length === 0) return 0
  return scores.reduce((sum, score) => sum + score, 0) / scores.length
}
