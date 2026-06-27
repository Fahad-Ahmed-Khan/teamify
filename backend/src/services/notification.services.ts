/** @format */
import { Notification } from '../models/Notification';
import { Types } from 'mongoose';

interface INotification {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  link?: string;
  read: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const getAllNotifications = async (
  userId: string,
): Promise<INotification[]> => {
  try {
    const notifications = await Notification.find({ userId }).lean<
      INotification[]
    >();
    return notifications;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    throw new Error('Failed to fetch notifications');
  }
};

export const markNotificationRead = async (
  id: string,
  userId: string,
): Promise<void> => {
  try {
    const result = await Notification.findOneAndUpdate(
      { _id: id, userId }, // Ensure user owns the notification
      { $set: { read: true } },
      { new: true },
    );

    if (!result) {
      throw new Error('Notification not found or access denied');
    }
  } catch (error) {
    console.error('Error marking notification as read:', error);
    throw new Error('Failed to mark notification as read');
  }
};

export const markAllNotificationsRead = async (
  userId: string,
): Promise<number> => {
  try {
    const result = await Notification.updateMany(
      { userId, read: false },
      { $set: { read: true } },
    );
    return result.modifiedCount; // Return number of updated notifications
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
    throw new Error('Failed to mark all notifications as read');
  }
};

// Additional useful function
export const getUnreadNotificationsCount = async (
  userId: string,
): Promise<number> => {
  try {
    return await Notification.countDocuments({ userId, read: false });
  } catch (error) {
    console.error('Error counting unread notifications:', error);
    throw new Error('Failed to get unread count');
  }
};
