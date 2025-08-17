import { Project, CreateProjectRequest, UpdateProjectRequest, ProjectResponse, ProjectsResponse } from '@/types/project';

const API_BASE_URL = '/api/projects';

// Get all projects
export async function getProjects(): Promise<ProjectsResponse> {
  try {
    const response = await fetch(API_BASE_URL);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to fetch projects');
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching projects:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch projects'
    };
  }
}

// Get a single project
export async function getProject(id: string): Promise<ProjectResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to fetch project');
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching project:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch project'
    };
  }
}

// Create a new project
export async function createProject(projectData: CreateProjectRequest): Promise<ProjectResponse> {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to create project');
    }
    
    return data;
  } catch (error) {
    console.error('Error creating project:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create project'
    };
  }
}

// Delete a project
export async function deleteProject(id: string): Promise<ProjectResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to delete project');
    }
    
    return data;
  } catch (error) {
    console.error('Error deleting project:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete project'
    };
  }
}
