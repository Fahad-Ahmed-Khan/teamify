/** @format */

import { Document, Schema, model } from 'mongoose';

// Interface for the Terms subdocument
export interface ITerms {
  equityPercent?: number;
  vestingMonths?: number;
  ipClause?: boolean;
  revenueShare?: number;
}

// Interface for the main Contract document
export interface IContract extends Document {
  templateType: 'equity' | 'ip' | 'revenue';
  founder: Schema.Types.ObjectId;
  skiller: Schema.Types.ObjectId;
  startupId: Schema.Types.ObjectId;
  terms: ITerms;
  status: 'draft' | 'pending' | 'signed' | 'rejected';
  founderSignedAt?: Date;
  skillerSignedAt?: Date;
  pdfUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Schema definition
const ContractSchema = new Schema<IContract>(
  {
    templateType: {
      type: String,
      required: true,
      enum: ['equity', 'ip', 'revenue'],
    },
    founder: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    skiller: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    startupId: {
      type: Schema.Types.ObjectId,
      ref: 'Idea',
      required: true,
    },
    terms: {
      equityPercent: Number,
      vestingMonths: Number,
      ipClause: Boolean,
      revenueShare: Number,
    },
    status: {
      type: String,
      enum: ['draft', 'pending', 'signed', 'rejected'],
      default: 'draft',
    },
    founderSignedAt: Date,
    skillerSignedAt: Date,
    pdfUrl: String,
  },
  { timestamps: true }, // Adds createdAt and updatedAt
);

// Create and export the model
export const Contract = model<IContract>('Contract', ContractSchema);
