/** @format */

import config from '../config/config';
import User, { IUser } from '../models/User';
import { uploadImage } from '../utils/cloudinaryFileHandler';
import ErrorHandler from '../utils/errorHandler';

export const getUserDetailService = async (userId: string) => {
  const isUserExists = await User.findById(userId);
  if (!isUserExists) {
    throw new ErrorHandler('User not found', 404);
  }
  return isUserExists;
};

export const updateUserProfileService = async (
  userId: string,
  file: Express.Multer.File | undefined,
  updated: Partial<IUser>,
) => {
  const isUserExists = await User.findById(userId);

  if (!isUserExists) {
    throw new ErrorHandler('User not found', 404);
  }

  let imageUrl = null;
  if (file) {
    const imagePath = config.CLOUDINARY_IMAGES_FOLDER_NAME + '/' + userId;
    imageUrl = await uploadImage(file, imagePath);
    isUserExists['profilePicture']['url'] = imageUrl.secure_url;
    isUserExists['profilePicture']['publicId'] = imageUrl.public_id;
  }

  const allowedFields: Array<keyof IUser> = [
    'fullName',
    'email',
    'bio',
    'phoneNo',
    'experience',
    'isVerified',
    'portfolio',
    'skills',
  ];

  for (const key of allowedFields) {
    if (updated[key] !== undefined) {
      isUserExists[key] = updated[key] as never;
    }
  }

  if (updated.email && updated.email !== isUserExists.email) {
    const emailExists = await User.findOne({ email: updated.email });
    if (emailExists) {
      throw new ErrorHandler('Email already in use', 400);
    }
  }

  await isUserExists.save();
  return isUserExists;
};
