/** @format */

import cloudinary from '../config/cloudinary';
import { v4 as uuidv4 } from 'uuid';

interface CloudinaryUploadResult {
  asset_id: string;
  public_id: string;
  version: number;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
  bytes: number;
  type: string;
  url: string;
  secure_url: string;
  [key: string]: unknown; // For any additional properties you may not have listed
}

export const uploadImage = (
  file: Express.Multer.File,
  filePath: string,
): Promise<CloudinaryUploadResult> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: filePath,
        resource_type: 'image',
      },
      (error, result) => {
        if (error) {
          // eslint-disable-next-line @typescript-eslint/prefer-promise-reject-errors
          reject(error);
        } else {
          console.log('Image Uploaded Successfully');
          resolve(result as unknown as CloudinaryUploadResult);
        }
      },
    );
    stream.end(file.buffer);
  });
};

export const uploadFile = (
  file: Express.Multer.File,
  filePath: string,
): Promise<CloudinaryUploadResult> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: filePath, resource_type: 'auto', filename_override: uuidv4() },
      (error, result) => {
        if (error) {
          // eslint-disable-next-line @typescript-eslint/prefer-promise-reject-errors
          reject(error);
        } else {
          console.log('File Uploaded Successfully');
          resolve(result as unknown as CloudinaryUploadResult);
        }
      },
    );
    stream.end(file.buffer);
  });
};

export const deleteImageFromCloudinary = async (publicId: string) => {
  await cloudinary.uploader.destroy(publicId);
};

export const extractPublicIdFromUrl = (url: string): string | undefined => {
  return url.split('/').pop()?.split('.')[0];
};
