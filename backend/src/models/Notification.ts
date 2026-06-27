/** @format */

import mongoose, { Document, Schema, Types } from 'mongoose';

export type MessageType = 'info' | 'warning' | 'success' | 'error';

export interface INotification extends Document {
  userId: Types.ObjectId;
  message: string;
  type: MessageType;
  read: boolean;
  link: string;
  timestamp: Date;
}

const NotificationSchema = new Schema({
  userId: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['info', 'warning', 'success', 'error'],
    default: 'info',
  },
  read: {
    type: Boolean,
    default: false,
  },
  link: {
    type: String,
  },
  timeStamp: {
    type: Date,
    default: Date.now,
  },
});

export const Notification = mongoose.model('Notification', NotificationSchema);
