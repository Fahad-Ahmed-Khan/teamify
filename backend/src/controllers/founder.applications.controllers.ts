/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import {
  getAllApplicationsForFounderStartups,
  updateApplicationStatus,
} from '../services/founder.applications.services';
import { ApplicationStatus } from '../models/Applications';

export const handleGettAllApplicationsForFounderStartups = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const applicationsList = await getAllApplicationsForFounderStartups(
      req.user.id,
    );

    res.status(200).json({
      data: applicationsList,
    });
  },
);

export const handleUpdateApplicationStatus = asyncHandler(
  async (req: Request, res: Response) => {
    const { applicationId } = req.params;
    const { status } = req.body as {
      status: ApplicationStatus;
    };

    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    if (!['accepted', 'rejected'].includes(status)) {
      throw new ErrorHandler('Invalid status', 400);
    }

    await updateApplicationStatus(applicationId, status);

    res.status(200).json({
      message: `Application status updated to ${status}`,
    });
  },
);
