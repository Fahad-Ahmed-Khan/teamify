/** @format */

import config from '../config/config';
import { Verification } from '../models/Verification';
import { uploadFile } from '../utils/cloudinaryFileHandler';
import ErrorHandler from '../utils/errorHandler';

export const skillerSumbitVerificationDocuments = async (
  skillerId: string,
  file: Express.Multer.File,
) => {
  const existing = await Verification.findOne({
    user: skillerId,
    role: 'skiller',
  });

  if (existing && existing.status !== 'rejected') {
    throw new ErrorHandler(
      'Verification document already submitted or approved.',
      400,
    );
  }

  const filePath = `${config.CLOUDINARY_IMAGES_FOLDER_NAME}/verification-docs/${skillerId}`;
  const { public_id, url } = await uploadFile(file, filePath);

  return await Verification.create({
    user: skillerId,
    role: 'skiller',
    document: {
      url: url,
      key: public_id,
    },
  });
};
