/**
 * Fetch all projects from the database
 */
export async function fetchProjects() {
  try {
    const response = await fetch('/api/projects', {
      cache: 'no-store'
    });
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch projects.');
    }
    
    return {
      success: true,
      projects: data.projects || []
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      projects: []
    };
  }
}

/**
 * Creates a new project (Admin authentication needed)
 */
export async function createProject(projectData) {
  try {
    const response = await fetch('/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to create project.');
    }
    
    return {
      success: true,
      project: data.project
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Deletes a project (Admin authentication needed)
 */
export async function removeProject(id) {
  try {
    const response = await fetch(`/api/projects?id=${id}`, {
      method: 'DELETE',
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to delete project.');
    }
    
    return {
      success: true
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}
