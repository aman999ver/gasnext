import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Inquiry from '@/models/Inquiry';

export async function POST(request) {
  try {
    await connectDB();
    const data = await request.json();

    const inquiry = new Inquiry({
      name: data.name,
      email: data.email,
      phone: data.phone || '',
      company: data.company || '',
      message: data.message,
      status: 'new'
    });

    await inquiry.save();

    return NextResponse.json({ 
      message: 'Inquiry submitted successfully' 
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating inquiry:', error);
    return NextResponse.json({ 
      error: 'Failed to submit inquiry' 
    }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    await connectDB();
    
    // Parse query parameters for pagination
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '50');
    const skip = parseInt(searchParams.get('skip') || '0');
    
    // Fetch inquiries with pagination
    const inquiries = await Inquiry.find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
      .lean() // Use lean() for better performance
      .exec();
    
    // Set cache headers (shorter cache for dynamic data)
    const response = NextResponse.json(inquiries);
    response.headers.set('Cache-Control', 'private, no-cache, no-store, must-revalidate');
    
    return response;
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch inquiries' 
    }, { status: 500 });
  }
}
