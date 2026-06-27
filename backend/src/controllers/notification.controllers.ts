/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import {
  getAllNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  getUnreadNotificationsCount,
} from '../services/notification.services';
import { Types } from 'mongoose';

export const getUserNotifications = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const notifications = await getAllNotifications(user.id);

    res.status(200).json({
      success: true,
      data: notifications,
    });
  },
);

export const readNotification = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    const { id } = req.params;

    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    if (!Types.ObjectId.isValid(id)) {
      throw new ErrorHandler('Invalid notification ID', 400);
    }

    await markNotificationRead(id, user.id);

    res.status(200).json({
      success: true,
      message: 'Notification marked as read',
    });
  },
);

export const readAllNotifications = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;

    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const count = await markAllNotificationsRead(user.id);

    res.status(200).json({
      success: true,
      message: `Marked ${count} notifications as read`,
    });
  },
);

export const getUnreadCount = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;

    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const count = await getUnreadNotificationsCount(user.id);

    res.status(200).json({
      success: true,
      count,
    });
  },
);
