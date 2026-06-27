/** @format */

import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcrypt';

export type UserRole = 'founder' | 'skiller' | 'investor' | 'admin';

export interface IUser extends Document {
  _id: string;
  fullName: string;
  email: string;
  password: string;
  bio: string;
  phoneNo: string;
  portfolio: string;
  profilePicture: {
    publicId: string;
    url: string;
  };
  skills: string[];
  experience: number;
  ratings: {
    totalRatings: number;
    totalReviews: number;
    averageRating: number;
  };
  isVerified: boolean;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  passwordResetToken: string;
  tokenExpiration: Date | null;
  comparePassword: (password: string) => Promise<boolean>;
}

const userSchema = new Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  bio: {
    type: String,
  },
  phoneNo: {
    type: String,
  },
  portfolio: {
    type: String,
  },
  profilePicture: {
    url: {
      type: String,
    },
    publicId: {
      type: String,
    },
  },
  skills: {
    type: [String],
  },
  ratings: {
    totalRatings: {
      type: Number,
      default: 0,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    averageRating: {
      type: Number,
      default: 0,
    },
  },
  role: {
    type: String,
    enum: ['founder', 'skiller', 'investor', 'admin'],
    default: 'founder',
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  experience: {
    type: Number,
    default: 0,
  },
  passwordResetToken: {
    type: String,
  },
  tokenExpiration: {
    type: Date,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(this.password, salt);
  this.password = passwordHash;
  next();
});

userSchema.methods.comparePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password as string);
};

export default mongoose.model<IUser>('User', userSchema);
