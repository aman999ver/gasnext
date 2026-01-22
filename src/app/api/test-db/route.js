import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import AdminUser from '@/models/AdminUser';
import mongoose from 'mongoose';

export async function GET() {
  try {
    await connectDB();
    
    const connection = mongoose.connection;
    const dbName = connection.db.databaseName;
    const mongoUri = process.env.MONGODB_URI || 'not set';
    const uriDisplay = mongoUri.replace(/\/\/[^:]+:[^@]+@/, '//***:***@');
    
    const allUsers = await AdminUser.find({});
    
    return NextResponse.json({
      connection: {
        database: dbName,
        uri: uriDisplay,
        readyState: connection.readyState === 1 ? 'connected' : 'not connected'
      },
      users: {
        total: allUsers.length,
        list: allUsers.map(u => ({
          username: u.username,
          email: u.email,
          active: u.active,
          role: u.role
        }))
      }
    });
  } catch (error) {
    return NextResponse.json({ 
      error: error.message,
      stack: error.stack,
      envCheck: {
        mongodbUri: process.env.MONGODB_URI ? 'set (hidden)' : 'not set'
      }
    }, { status: 500 });
  }
}
