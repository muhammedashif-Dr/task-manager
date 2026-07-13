import mongoose from 'mongoose';
import User from '../models/User.js';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Seed admin credentials if defined
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (adminEmail && adminPassword) {
      const adminExists = await User.findOne({ email: adminEmail.toLowerCase() });
      if (!adminExists) {
        await User.create({
          username: 'admin',
          email: adminEmail.toLowerCase(),
          password: adminPassword, // Will be auto-hashed by User model pre-save hook
        });
        console.log(`Admin user seeded successfully: ${adminEmail}`);
      }
    }
  } catch (error) {
    console.error(`Database connection or seeding error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
