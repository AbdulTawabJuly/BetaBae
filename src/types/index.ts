// Main type exports for the application
// Provides centralized access to all TypeScript interfaces and types
// Ensures consistent type definitions across the codebase

export * from './project';

// Analysis types
export type {
  ProjectAnalysisRequest,
  AnalysisReport,
  AnalysisResponse,
  AnalysisPrompt,
  AnalysisConfig,
} from './analysis';
