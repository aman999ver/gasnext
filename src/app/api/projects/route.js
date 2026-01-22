import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';

export async function GET(request) {
  try {
    await connectDB();
    
    // Parse query parameters for pagination and filtering
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '100');
    const skip = parseInt(searchParams.get('skip') || '0');
    const featured = searchParams.get('featured');
    
    // Build query
    const query = {};
    if (featured === 'true') {
      query.featured = true;
    }
    
    // Fetch projects with pagination
    const projects = await Project.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
      .lean() // Use lean() for better performance - returns plain JS objects
      .exec();
    
    // Set cache headers
    const response = NextResponse.json(projects);
    response.headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    
    return response;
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
