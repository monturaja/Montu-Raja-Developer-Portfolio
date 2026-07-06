import { cookies } from 'next/headers';
import { getCollection, saveToCollection, deleteFromCollection } from '@/lib/db';

// Helper to check admin authorization
async function isAuthorized() {
  const cookieStore = await cookies();
  const session = cookieStore.get('admin_session');
  return session && session.value === 'authenticated';
}

/**
 * GET /api/projects - Fetch all projects
 */
export async function GET() {
  try {
    const projects = getCollection('projects');
    return Response.json({ success: true, projects });
  } catch (error) {
    return Response.json(
      { success: false, message: 'Failed to retrieve projects' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/projects - Create a new project (Admin Only)
 */
export async function POST(request) {
  try {
    if (!await isAuthorized()) {
      return Response.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const data = await request.json();
    
    // Simple validation
    if (!data.title || !data.description || !data.category) {
      return Response.json(
        { success: false, message: 'Missing required fields: title, description, and category.' },
        { status: 400 }
      );
    }

    const newProject = {
      title: data.title,
      description: data.description,
      longDescription: data.longDescription || data.description,
      category: data.category,
      tags: Array.isArray(data.tags) ? data.tags : data.tags.split(',').map(t => t.trim()),
      features: Array.isArray(data.features) ? data.features : (data.features ? data.features.split(',').map(f => f.trim()) : []),
      githubUrl: data.githubUrl || 'https://github.com',
      liveUrl: data.liveUrl || 'https://github.com',
      imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      featured: !!data.featured
    };

    const savedProject = saveToCollection('projects', newProject);

    return Response.json(
      { success: true, message: 'Project created successfully', project: savedProject },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { success: false, message: 'Failed to create project' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/projects - Remove a project (Admin Only)
 */
export async function DELETE(request) {
  try {
    if (!await isAuthorized()) {
      return Response.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return Response.json(
        { success: false, message: 'Missing project ID parameter' },
        { status: 400 }
      );
    }

    const deleted = deleteFromCollection('projects', id);

    if (deleted) {
      return Response.json({ success: true, message: 'Project deleted successfully' });
    }

    return Response.json(
      { success: false, message: 'Project not found' },
      { status: 404 }
    );
  } catch (error) {
    return Response.json(
      { success: false, message: 'Failed to delete project' },
      { status: 500 }
    );
  }
}
