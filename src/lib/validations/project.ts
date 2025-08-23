// Project validation schemas using Zod
// Provides type-safe validation for project creation and updates
// Ensures data integrity and consistent error handling

import { z } from 'zod';

export const createProjectSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters')
    .trim(),
  
  description: z
    .string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),
});

export const updateProjectSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters')
    .trim()
    .optional(),
  
  description: z
    .string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),
});

export const projectIdSchema = z.object({
  id: z.string().min(1, 'Project ID is required'),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type ProjectIdInput = z.infer<typeof projectIdSchema>;

// Legacy interface for backward compatibility
export interface ProjectValidation {
  name: string;
  description?: string;
}

// Legacy validation function for backward compatibility
export function validateCreateProject(data: unknown): { isValid: boolean; errors: string[] } {
  try {
    createProjectSchema.parse(data);
    return { isValid: true, errors: [] };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        isValid: false,
        errors: error.errors.map(err => err.message)
      };
    }
    return {
      isValid: false,
      errors: ['Invalid data format']
    };
  }
}
