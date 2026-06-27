/** @format */

import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IAnnouncement extends Document {
  title: string;
  description: string;
  file: {
    url: string;
    key: string;
  };
  postedBy: Types.ObjectId;
  startup: Types.ObjectId;
  timestamp: Date;
}

export const announcementSchema = new Schema<IAnnouncement>({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  file: {
    url: {
      type: String,
    },
    key: {
      type: String,
    },
  },
  postedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  startup: {
    type: Schema.Types.ObjectId,
    ref: 'Idea',
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model<IAnnouncement>(
  'Announcement',
  announcementSchema,
);
