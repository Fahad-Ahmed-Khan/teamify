/** @format */

import ErrorHandler from '../utils/errorHandler';
import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import {
  getTasksByFounder,
  getTeamPerformaceByFounder,
  getTimelineByFounder,
} from '../services/founder.team.insights.services';

export const handleGetTasksByFounder = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    if (!user) {
      throw new ErrorHandler('unauthorized', 401);
    }
    const tasks = await getTasksByFounder(user.id);

    res.status(200).json({
      data: tasks,
    });
  },
);

export const handleGetTeamPerformace = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    if (!user) {
      throw new ErrorHandler('unauthorized', 401);
    }
    const performace = await getTeamPerformaceByFounder(user.id);
    res.status(200).json({
      data: performace,
    });
  },
);

export const handleGetTimelineByFounder = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    if (!user) {
      throw new ErrorHandler('unauthorized', 401);
    }
    const timeline = await getTimelineByFounder(user.id);
    res.status(200).json({
      data: timeline,
    });
  },
);
