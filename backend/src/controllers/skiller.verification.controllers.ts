/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import { skillerSumbitVerificationDocuments } from '../services/skiller.verification.services';

export const handleSkillerVerificationDocs = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    const file = req.file; // Could be `undefined`

    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    if (!file) {
      // Corrected condition (checks for absence of file)
      throw new ErrorHandler('Please upload verification documents', 400);
    }

    await skillerSumbitVerificationDocuments(user.id, file);

    res.status(200).json({
      message:
        'Your documents have been submitted successfully for verification',
    });
  },
);
