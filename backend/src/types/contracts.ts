/** @format */

import { Types } from 'mongoose';
import { ITerms } from '../models/Contract';

export interface UserRef {
  _id: Types.ObjectId;
  fullName: string;
  email: string;
  role: string;
}

export interface StartupRef {
  _id: Types.ObjectId;
  title: string;
}

export interface PopulatedContract extends Document {
  _id: Types.ObjectId;
  templateType: string;
  founder: UserRef;
  skiller: UserRef;
  startupId: StartupRef;
  terms: ITerms;
  status: string;
  founderSignedAt?: Date;
  skillerSignedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  __v?: number;
}
