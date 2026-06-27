/** @format */

import config from '../config/config';
import { Verification } from '../models/Verification';
import { uploadFile } from '../utils/cloudinaryFileHandler';
import ErrorHandler from '../utils/errorHandler';

export const founderSumbitVerificationDocuments = async (
  founderId: string,
  file: Express.Multer.File,
) => {
  const existing = await Verification.findOne({
    user: founderId,
    role: 'founder',
  });

  if (existing && existing.status !== 'rejected') {
    throw new ErrorHandler(
      'Verification document already submitted or approved.',
      400,
    );
  }

  const filePath = `${config.CLOUDINARY_IMAGES_FOLDER_NAME}/verification-docs/${founderId}`;
  const { public_id, url } = await uploadFile(file, filePath);

  return await Verification.create({
    user: founderId,
    role: 'founder',
    document: {
      url: url,
      key: public_id,
    },
  });
};
