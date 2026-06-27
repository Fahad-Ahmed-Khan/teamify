/** @format */

import mongoose from 'mongoose';
import config from './config';

const connectDB = async () => {
  try {
    await mongoose.connect(config.DATABASE_URL);
    console.log(`✅ MongoDB Connected Successfully to ${config.DATABASE_URL}`);
  } catch (error: unknown) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
