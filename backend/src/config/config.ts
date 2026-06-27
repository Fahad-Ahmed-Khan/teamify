/** @format */

import DotenvFlow from 'dotenv-flow';

DotenvFlow.config();

export default {
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',
  ENV: process.env.ENV || 'development',
  PORT: process.env.PORT || 3000,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRE_IN: process.env.JWT_EXPIRE_IN || '7d',
  DATABASE_URL:
    process.env.DATABASE_URL || 'mongodb://localhost:27017/teamify',

  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
  CLOUDINARY_IMAGES_FOLDER_NAME: process.env.CLOUDINARY_IMAGES_FOLDER_NAME,

  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN || '',
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN || '',
  ACCESS_TOKEN_EXPIRE: process.env.ACCESS_TOKEN_EXPIRE || '900', // Default to 15 minutes
  REFRESH_TOKEN_EXPIRE: process.env.REFRESH_TOKEN_EXPIRE || '604800', // Default to 7 days

  AI_SERVICE_HOST: process.env.AI_SERVICE_HOST,
  AI_SERVICE_PORT: process.env.AI_SERVICE_PORT,

  EMAIL_HOST: process.env.EMAIL_HOST,
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,
  EMAIL_SERVER: process.env.EMAIL_HOST,
  EMAIL_PORT: process.env.EMAIL_PORT,
};
