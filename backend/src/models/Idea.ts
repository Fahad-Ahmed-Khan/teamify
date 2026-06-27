/** @format */

import mongoose, { Document, Schema } from 'mongoose';

export interface IIdea extends Document {
  _id: string;
  title: string;
  tagline: string;
  description: string;
  industry:
    | 'tech'
    | 'healthcare'
    | 'finance'
    | 'education'
    | 'ecommerce'
    | 'sustainability'
    | 'ai'
    | 'fintech'
    | 'edtech'
    | 'healthtech';
  stage: 'idea' | 'prototype' | 'mvp' | 'revenue' | 'scaling';
  targetMarket: string;
  competitiveAdvantage: string;
  fundingRequired: number;
  equityOffered: number;
  website?: string;
  timeline: string;
  pitchDeck?: {
    url: string;
    key: string;
  };
  collaborationTerms: string;
  requiredSkills: Array<
    | 'frontend'
    | 'backend'
    | 'fullstack'
    | 'mobile'
    | 'uiux'
    | 'product'
    | 'marketing'
    | 'content'
    | 'finance'
    | 'legal'
    | 'sales'
    | 'data'
    | 'ai'
    | 'blockchain'
  >;
  status: 'draft' | 'published' | 'closed';
  createdAt: Date;
  updatedAt: Date;
  founder: string; // Reference to User _id
  teamMembers?: Array<{
    user: string; // Reference to User _id
    role: string;
    equity?: number;
    joinedAt: Date;
  }>;
  interestedUsers?: Array<{
    user: string; // Reference to User _id
    role: string;
    equity?: number;
    joinedAt: Date;
  }>;
  views: number;
}

const ideaSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Startup name is required'],
      trim: true,
      maxlength: [100, 'Startup name cannot exceed 100 characters'],
    },
    tagline: {
      type: String,
      required: [true, 'Tagline is required'],
      trim: true,
      maxlength: [200, 'Tagline cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Detailed description is required'],
    },
    industry: {
      type: String,
      required: [true, 'Industry is required'],
      enum: [
        'tech',
        'healthcare',
        'finance',
        'education',
        'ecommerce',
        'sustainability',
        'ai',
        'fintech',
        'edtech',
        'healthtech',
      ],
    },
    stage: {
      type: String,
      required: [true, 'Development stage is required'],
      enum: ['idea', 'prototype', 'mvp', 'revenue', 'scaling'],
    },
    targetMarket: {
      type: String,
      required: [true, 'Target market description is required'],
    },
    competitiveAdvantage: {
      type: String,
      required: [true, 'Competitive advantage is required'],
    },
    fundingRequired: {
      type: Number,
      min: [0, 'Funding cannot be negative'],
      default: 0,
    },
    equityOffered: {
      type: Number,
      min: [0, 'Equity cannot be negative'],
      max: [100, 'Equity cannot exceed 100%'],
      default: 0,
    },
    website: {
      type: String,
    },
    timeline: {
      type: String,
      required: [true, 'Project timeline is required'],
    },
    pitchDeck: {
      url: String,
      key: String, // For file storage reference
    },
    collaborationTerms: {
      type: String,
      required: [true, 'Collaboration terms are required'],
    },
    requiredSkills: [
      {
        type: String,
        enum: [
          'frontend',
          'backend',
          'fullstack',
          'mobile',
          'uiux',
          'product',
          'marketing',
          'content',
          'finance',
          'legal',
          'sales',
          'data',
          'ai',
          'blockchain',
        ],
        required: [true, 'At least one skill is required'],
      },
    ],
    status: {
      type: String,
      enum: ['draft', 'published', 'closed'],
      default: 'draft',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
    founder: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    teamMembers: [
      {
        user: {
          type: Schema.Types.ObjectId,
          ref: 'User',
        },
        role: String,
        equity: Number,
        joinedAt: Date,
      },
    ],
    interestedUsers: [
      {
        user: {
          type: Schema.Types.ObjectId,
          ref: 'User',
        },
        role: String,
        equity: Number,
        joinedAt: Date,
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Indexes for better query performance
ideaSchema.index({ title: 'text', tagline: 'text', description: 'text' });
ideaSchema.index({ industry: 1, stage: 1 });
ideaSchema.index({ founder: 1 });
ideaSchema.index({ requiredSkills: 1 });

export default mongoose.model('Idea', ideaSchema);
