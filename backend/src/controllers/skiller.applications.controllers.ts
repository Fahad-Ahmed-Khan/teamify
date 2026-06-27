/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import mongoose from 'mongoose';
import {
  getSkillerApplications,
  skillerApplyToStartup,
  skillerWithdrawApplication,
} from '../services/skiller.applications.services';

export const handleGetSkillerApplications = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    if (!user) {
      throw new ErrorHandler(
        'Authentication required. Please log in to get startup application.',
        401,
      );
    }

    const applicationsData = await getSkillerApplications(user.id);

    res.status(200).json({
      success: true,
      data: applicationsData,
    });
  },
);

export const handleSkillerApplyToStartup = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.body as { id: string };
    const user = req.user;

    if (!user) {
      throw new ErrorHandler(
        'Authentication required. Please log in to request joining a startup.',
        401,
      );
    }

    if (id == undefined || id == null) {
      throw new ErrorHandler(
        'Startup ID is required to process your request.',
        400,
      );
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ErrorHandler(
        'Invalid startup ID format. Please provide a valid startup reference.',
        400,
      );
    }

    await skillerApplyToStartup(user.id, id);

    res.status(200).json({
      success: true,
      message:
        'Your request to join the startup has been submitted successfully.',
    });
  },
);

export const handleSkillerWithdrawApplication = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.body as { id: string };
    const user = req.user;

    if (!user) {
      throw new ErrorHandler(
        'Authentication required. Please log in to withdrawn startup application.',
        401,
      );
    }

    if (id == undefined || id == null) {
      throw new ErrorHandler(
        'Startup ID is required to process your request.',
        400,
      );
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ErrorHandler(
        'Invalid startup ID format. Please provide a valid startup reference.',
        400,
      );
    }

    await skillerWithdrawApplication(user.id, id);

    res.status(200).json({
      success: true,
      message: 'Your start application withdrawn successfully',
    });
  },
);
