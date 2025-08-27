import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';

// GET single project
export async function GET(request, { params }) {
  try {
    await connectDB();
    const project = await Project.findById(params.id);
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }
    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    await connectDB();
    const { id } = params;
    const data = await request.json();

    // Validate required fields
    if (!data.title || !data.description || !data.category) {
      return NextResponse.json({ 
        error: 'Missing required fields: title, description, and category are required' 
      }, { status: 400 });
    }

    // Validate category
    const validCategories = ['web', 'mobile', 'design', 'software'];
    if (!validCategories.includes(data.category)) {
      return NextResponse.json({ 
        error: `Invalid category. Must be one of: ${validCategories.join(', ')}` 
      }, { status: 400 });
    }

    const project = await Project.findByIdAndUpdate(
      id,
      {
        title: data.title,
        description: data.description,
        category: data.category,
        technologies: data.technologies || [],
        liveUrl: data.liveUrl || '',
        imageUrl: data.imageUrl || '',
        featured: data.featured || false
      },
      { new: true }
    );

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json(project);

  } catch (error) {
    console.error('Error updating project:', error);
    
    // Provide more specific error messages for validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return NextResponse.json({ 
        error: 'Validation failed',
        details: validationErrors.join(', ')
      }, { status: 400 });
    }
    
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const { id } = params;

    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Project deleted successfully' });

  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}
