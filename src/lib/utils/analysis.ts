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
