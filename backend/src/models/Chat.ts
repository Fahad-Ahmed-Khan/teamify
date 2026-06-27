/** @format */

import mongoose, { Document, Schema, Types } from 'mongoose';
import { IUser } from './User';

type messageType = 'text' | 'file';
type senderRole = 'investor' | 'skiller' | 'founder';

export interface IChat extends Document {
  startupId: Types.ObjectId;
  senderId: Types.ObjectId | IUser;
  senderRole: senderRole;
  content: string;
  messageType: messageType;
  fileUrl: {
    url: string;
    key: string;
  };
  fileName: string;
  fileSize: number;
  timestamp: Date;
}

const chatSchema = new Schema<IChat>({
  startupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Idea',
    required: true,
  },
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  senderRole: {
    type: String,
    enum: ['investor', 'skiller', 'founder'],
  },
  content: {
    type: String, // Used for text OR file name
  },
  messageType: {
    type: String,
    enum: ['text', 'file'],
    default: 'text',
  },
  fileUrl: {
    url: {
      type: String,
    },
    key: {
      type: String,
    },
  },
  fileName: {
    type: String,
  },
  fileSize: {
    type: Number,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Chat', chatSchema);
