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
    
    const inquiries = await Inquiry.find({})
      .sort({ createdAt: -1 })
      .limit(100);

    return NextResponse.json(inquiries);

  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch inquiries' 
    }, { status: 500 });
  }
}
