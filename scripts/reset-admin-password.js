import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import AdminUser from '../src/models/AdminUser.js';

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://geniusappsolu:sslj@cluster0.dqkklnk.mongodb.net/gas?retryWrites=true&w=majority&appName=Cluster0';

// Get password from command line argument or use default
const newPassword = process.argv[2] || 'genius@2580';

async function resetPassword() {
  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully!\n');

    // Find admin user
    const adminUser = await AdminUser.findOne({ username: 'genius' });
    
    if (!adminUser) {
      console.log('❌ Admin user with username "genius" not found.');
      return;
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);
    
    // Update password and ensure account is active
    adminUser.passwordHash = hashedPassword;
    adminUser.active = true;
    await adminUser.save();

    console.log('✅ Password reset successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Username: ${adminUser.username}`);
    console.log(`New Password: ${newPassword}`);
    console.log(`Account Status: Active`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n⚠️  IMPORTANT: Change these credentials in production!');

  } catch (error) {
    console.error('Error resetting password:', error);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log('\nMongoDB connection closed.');
  }
}

// Run the reset
resetPassword();
