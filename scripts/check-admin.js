import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import AdminUser from '../src/models/AdminUser.js';

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://geniusappsolu:sslj@cluster0.dqkklnk.mongodb.net/gas?retryWrites=true&w=majority&appName=Cluster0';

async function checkAdmin() {
  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully!\n');

    // Check for admin user with username 'genius'
    const adminUser = await AdminUser.findOne({ username: 'genius' });
    
    if (!adminUser) {
      console.log('❌ Admin user with username "genius" not found.');
      console.log('Available users:');
      const allUsers = await AdminUser.find({});
      allUsers.forEach(user => {
        console.log(`  - Username: ${user.username}, Email: ${user.email}, Active: ${user.active}`);
      });
      return;
    }

    console.log('✅ Admin user found!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Username: ${adminUser.username}`);
    console.log(`Email: ${adminUser.email}`);
    console.log(`Role: ${adminUser.role}`);
    console.log(`Active: ${adminUser.active ? '✅ Yes' : '❌ No'}`);
    console.log(`Last Login: ${adminUser.lastLogin || 'Never'}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    if (!adminUser.active) {
      console.log('⚠️  WARNING: Account is INACTIVE!');
      console.log('This is why login is failing.\n');
      
      // Activate the account
      adminUser.active = true;
      await adminUser.save();
      console.log('✅ Account has been activated!');
    }

    // Test password
    const testPassword = 'genius@2580';
    const isPasswordValid = await bcrypt.compare(testPassword, adminUser.passwordHash);
    
    if (isPasswordValid) {
      console.log(`✅ Password is correct for "genius@2580"`);
    } else {
      console.log(`❌ Password does NOT match "genius@2580"`);
      console.log('\nTo reset the password, run: node scripts/reset-admin-password.js');
    }

  } catch (error) {
    console.error('Error checking admin user:', error);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log('\nMongoDB connection closed.');
  }
}

// Run the check
checkAdmin();
