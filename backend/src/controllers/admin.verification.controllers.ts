/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import { getAllVerificationsByAdmin } from '../services/admin.verification.services';

export const handleAdminGetAllVerifications = asyncHandler(
  async (req: Request, res: Response) => {
    const { role } = req.query;
    const user = req.user;
    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }
    if (!role || typeof role !== 'string') {
      throw new ErrorHandler('Please provide correct role', 400);
    }
    const data = await getAllVerificationsByAdmin(role);
    res.status(200).json({
      data: data,
      success: true,
    });
  },
);
