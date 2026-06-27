/** @format */

import mongoose, { Document, Schema } from 'mongoose';

export interface IVerification extends Document {
  user: mongoose.Types.ObjectId;
  role: 'founder' | 'skiller';
  document: {
    url: string;
    key: string;
  };
  status: 'pending' | 'approved' | 'rejected';
  reviewedAt?: Date;
  reviewedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const verificationSchema = new Schema<IVerification>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true, // one verification per founder
    },
    role: {
      type: String,
      enum: ['founder', 'skiller'],
      required: true,
    },
    document: {
      url: { type: String, required: true },
      key: { type: String, required: true },
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    reviewedAt: Date,
    reviewedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User', // admin
    },
  },
  {
    timestamps: true,
  },
);

export const Verification = mongoose.model<IVerification>(
  'Verification',
  verificationSchema,
);
