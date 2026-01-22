import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import AdminUser from '@/models/AdminUser';
import bcrypt from 'bcryptjs';
import { sign } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function POST(request) {
  try {
    // Only log in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Login attempt - Connecting to database...');
    }
    
    await connectDB();
    
    if (process.env.NODE_ENV === 'development') {
      console.log('Database connected successfully');
    }
    
    const { username, password } = await request.json();
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`Login attempt for username: ${username}`);
    }

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    // Check if user exists
    const user = await AdminUser.findOne({ username }).lean();
    if (!user) {
      if (process.env.NODE_ENV === 'development') {
        console.error(`Login failed: User '${username}' not found`);
      }
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`User found: ${user.username}, Active: ${user.active}`);
    }

    // Check if user is active
    if (!user.active) {
      if (process.env.NODE_ENV === 'development') {
        console.error(`Login failed: User '${username}' is not active`);
      }
      return NextResponse.json(
        { error: 'Account is inactive. Please contact administrator.' },
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      if (process.env.NODE_ENV === 'development') {
        console.error(`Login failed: Invalid password for user '${username}'`);
      }
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Update last login
    await AdminUser.findByIdAndUpdate(user._id, { lastLogin: new Date() });

    // Create JWT token
    const token = sign(
      { userId: user._id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    const response = NextResponse.json({
      message: 'Login successful',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });

    // Set HTTP-only cookie
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60, // 24 hours
    });

    return response;
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Login error:', error);
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
