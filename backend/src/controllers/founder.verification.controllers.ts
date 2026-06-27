/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import { founderSumbitVerificationDocuments } from '../services/founder.verification.services';
import { updateVerificationStatus } from '../services/admin.verification.services';

export const handleFounderVerificationDocs = asyncHandler(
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

    await founderSumbitVerificationDocuments(user.id, file);

    res.status(200).json({
      message:
        'Your documents have been submitted successfully for verification',
    });
  },
);

export const handleUpdateVerificationStatus = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    const { id } = req.params;
    const { status } = req.body as { status: 'approved' | 'rejected' };
    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }
    const updated = await updateVerificationStatus(id, status, user.id);
    res.status(200).json({ message: `Verification ${status}`, data: updated });
  },
);
