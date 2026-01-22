import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Service from '@/models/Service';

export async function GET() {
  try {
    await connectDB();
    
    // Fetch active services with lean() for better performance
    const services = await Service.find({ active: true })
      .sort({ createdAt: -1 })
      .lean() // Use lean() for better performance
      .exec();
    
    // Set cache headers (services don't change often)
    const response = NextResponse.json(services);
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    
    return response;
  } catch (error) {
    console.error('Error fetching services:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch services' 
    }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const data = await request.json();

    const service = new Service({
      title: data.title,
      description: data.description,
      features: data.features || [],
      icon: data.icon || 'Settings',
      category: data.category
    });

    await service.save();

    return NextResponse.json({ 
      message: 'Service created successfully',
      service 
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating service:', error);
    return NextResponse.json({ 
      error: 'Failed to create service' 
    }, { status: 500 });
  }
}
