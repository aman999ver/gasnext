import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import AdminUser from '../src/models/AdminUser.js';

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://geniusappsolu:sslj@cluster0.dqkklnk.mongodb.net/gas?retryWrites=true&w=majority&appName=Cluster0';

async function setupAdmin() {
  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully!');

    // Check if admin user already exists
    const existingAdmin = await AdminUser.findOne({ username: 'admin' });
    
    if (existingAdmin) {
      console.log('Admin user already exists. Skipping creation.');
      return;
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('genius@2580', 12);
    
    const adminUser = new AdminUser({
      username: 'genius',
      email: 'admin@genius-apps.com',
      passwordHash: hashedPassword,
      role: 'super-admin',
      active: true
    });

    await adminUser.save();
    console.log('Admin user created successfully!');
    console.log('Username: admin');
    console.log('Password: admin123');
    console.log('⚠️  IMPORTANT: Change these credentials in production!');

  } catch (error) {
    console.error('Error setting up admin user:', error);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
}

// Run the setup
setupAdmin();
