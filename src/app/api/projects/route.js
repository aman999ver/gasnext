import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';

export async function GET() {
  try {
    await connectDB();
    
    const projects = await Project.find({})
      .sort({ createdAt: -1 });

    return NextResponse.json(projects);

  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch projects' 
    }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const data = await request.json();

    // Debug: Log the received data
    console.log('Received project data:', data);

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

    const project = new Project({
      title: data.title,
      description: data.description,
      category: data.category,
      technologies: data.technologies || [],
      liveUrl: data.liveUrl || '',
      imageUrl: data.imageUrl || '',
      featured: data.featured || false
    });

    await project.save();

    return NextResponse.json({ 
      message: 'Project created successfully',
      project 
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating project:', error);
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      stack: error.stack
    });
    
    // Provide more specific error messages for validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return NextResponse.json({ 
        error: 'Validation failed',
        details: validationErrors.join(', ')
      }, { status: 400 });
    }
    
    return NextResponse.json({ 
      error: 'Failed to create project',
      details: error.message 
    }, { status: 500 });
  }
}
