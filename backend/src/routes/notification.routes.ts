/** @format */

import express from 'express';
import {
  getUnreadCount,
  getUserNotifications,
  readAllNotifications,
  readNotification,
} from '../controllers/notification.controllers';
import { isAuthenticated } from '../middleware/auth';

const notificationRouter = express.Router();

notificationRouter.get('/', isAuthenticated, getUserNotifications);
notificationRouter.get('/unread-count', isAuthenticated, getUnreadCount);
notificationRouter.patch('/:id/read', isAuthenticated, readNotification);
notificationRouter.patch('/read-all', isAuthenticated, readAllNotifications);

export default notificationRouter;
