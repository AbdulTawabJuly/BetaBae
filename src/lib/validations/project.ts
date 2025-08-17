export interface ProjectValidation {
  name: string;
  description?: string;
}

export function validateCreateProject(data: unknown): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  const projectData = data as { name?: unknown; description?: unknown };

  if (!projectData.name || typeof projectData.name !== 'string') {
    errors.push('Name is required and must be a string');
  }

  if (typeof projectData.name === 'string' && projectData.name.trim().length === 0) {
    errors.push('Name cannot be empty');
  }

  if (typeof projectData.name === 'string' && projectData.name.length > 100) {
    errors.push('Name must be less than 100 characters');
  }

  if (projectData.description && typeof projectData.description !== 'string') {
    errors.push('Description must be a string');
  }

  if (typeof projectData.description === 'string' && projectData.description.length > 500) {
    errors.push('Description must be less than 500 characters');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}
