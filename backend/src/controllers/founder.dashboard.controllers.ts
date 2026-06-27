/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import { getFounderAnalytics } from '../services/founder.dashboard.services';

export const handleGetFounderAnalytics = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    console.log(user);
    if (!user) {
      throw new ErrorHandler('Unautorized', 401);
    }

    const data = await getFounderAnalytics(user.id);

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);
