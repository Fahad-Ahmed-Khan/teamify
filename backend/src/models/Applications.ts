/** @format */

import mongoose, { Types } from 'mongoose';
import { Document } from 'mongoose';

export type ApplicationStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'withdrawn';

export type ApplicantRole = 'skiller' | 'investor';

export interface IApplications extends Document {
  startup: Types.ObjectId;
  applicant: Types.ObjectId;
  applicantRole: ApplicantRole;
  status: ApplicationStatus;
  message: { type: string };
  appliedAt: { type: Date };
}

const applicationSchema = new mongoose.Schema({
  startup: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Idea',
    required: true,
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  applicantRole: {
    type: String,
    enum: ['skiller', 'investor'],
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'withdrawn'],
    default: 'pending',
  },
  message: { type: String },
  appliedAt: { type: Date, default: Date.now },
});

export default mongoose.model<IApplications>('Application', applicationSchema);
