/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';

import {
  getAllAnnouncement,
  getAllTeamMembers,
  getTasksByStartup,
} from '../services/investor.collaboration.services';

export const handleGetTeamMembers = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = req.user;

    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const data = await getAllTeamMembers(id);

    res.status(200).json({
      data: data,
    });
  },
);

export const handleGetAllAnnouncement = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = req.user;
    if (!user) {
      throw new ErrorHandler(
        'Authentication required to get all announcements',
        401,
      );
    }

    const data = await getAllAnnouncement(id);

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

export const handleGetTasksByStartup = asyncHandler(async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  if (!user) {
    throw new ErrorHandler('Unauthorized', 401);
  }
  const tasks = await getTasksByStartup(id);
  res.status(200).json({ success: true, data: tasks });
});
