/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import {
  getUserDetailService,
  updateUserProfileService,
} from '../services/user.services';
import ErrorHandler from '../utils/errorHandler';
import { IUser } from '../models/User';

export const getUserDetail = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }
    const user = await getUserDetailService(req.user.id);
    res.status(200).json({
      data: user,
    });
  },
);

export const updaterUserProfile = asyncHandler(
  async (req: Request, res: Response) => {
    let user = req.body as Partial<IUser>;
    console.log(user);
    const file = req.file;

    let skillsArray: string[];

    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      skillsArray =
        typeof user.skills == 'string' ? JSON.parse(user.skills) : user.skills;

      if (!Array.isArray(skillsArray)) {
        throw new Error('Skills must be an array');
      }
    } catch (error: unknown) {
      console.log(error);
      throw new ErrorHandler('Invalid skills format. Expected JSON array', 400);
    }

    if (!req?.user?.id) {
      throw new ErrorHandler('Request not include user', 401);
    }

    user = {
      ...user,
      skills: skillsArray,
    };

    const updatedUser = await updateUserProfileService(
      req.user?.id,
      file,
      user,
    );

    res.status(200).json({
      message: 'success',
      data: updatedUser,
    });
  },
);
