/** @format */

import User from '../models/User';
import ErrorHandler from '../utils/errorHandler';
import crypto from 'crypto';
import bcrypt from 'bcrypt';
import config from '../config/config';
import ejs from 'ejs';
import path from 'path';
import { sendEmail } from '../utils/sendEmail';

export const registerUserService = async (userData: {
  fullName: string;
  email: string;
  password: string;
  phoneNo: string;
  role: string;
}) => {
  const { fullName, email, password, phoneNo, role } = userData;

  const userExists = await User.findOne({
    email,
  });

  if (userExists) {
    throw new ErrorHandler('Email already exists', 400);
  }

  const user = new User({
    fullName,
    email,
    password,
    phoneNo,
    role,
  });
  await user.save();
  return user;
};

export const loginUserService = async (email: string, password: string) => {
  const isUser = await User.findOne({ email }).select('+password');

  if (!isUser) {
    throw new ErrorHandler('User not found', 400);
  }

  if (!(await isUser.comparePassword(password))) {
    throw new ErrorHandler('Invalid password', 400);
  }

  return { user: isUser };
};

export const changedPasswordService = async (
  userId: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> => {
  // Find the user in database
  const user = await User.findById(userId).populate('password');

  if (!user) {
    throw new ErrorHandler(
      'User account not found. Please try logging in again.',
      404,
    );
  }

  // Verify current password
  const isPasswordValid = await user.comparePassword(currentPassword);
  if (!isPasswordValid) {
    throw new ErrorHandler(
      'The current password you entered is incorrect. Please try again.',
      401,
    );
  }
  if (currentPassword === newPassword) {
    throw new ErrorHandler(
      'New password must be different from your current password.',
      400,
    );
  }
  user.password = newPassword;
  await user.save();
};

export const forgetPasswordService = async (email: string) => {
  const user = await User.findOne({
    email: email,
  });

  if (!user) {
    throw new ErrorHandler('User not found', 404);
  }

  const passwordResetToken = crypto.randomBytes(20).toString('hex');
  const hashedPasswordResetToken = await bcrypt.hash(passwordResetToken, 10);
  const tokenExpiration = new Date(Date.now() + 60 * 60 * 1000);

  const resetLink = `${config.FRONTEND_URL}/reset-password?token=${hashedPasswordResetToken}`;

  user.passwordResetToken = hashedPasswordResetToken;
  user.tokenExpiration = tokenExpiration;

  await user.save();

  const htmlData = {
    user: {
      fullName: user.fullName,
    },
    resetLink,
  };

  let html = undefined;

  html = await ejs.renderFile(
    path.join(__dirname, '../templates/reset-password.ejs'),
    htmlData,
  );

  await sendEmail({
    to: user.email,
    subject: 'Reset Password',
    html: html,
  });
  return true;
};

export const resetPasswordService = async (
  newPassword: string,
  token: string,
) => {
  const user = await User.findOne({
    passwordResetToken: token,
    tokenExpiration: {
      $gt: new Date(),
    },
  });

  if (!user) {
    throw new ErrorHandler('Invalid or expired token', 400);
  }

  user.password = newPassword;
  user.passwordResetToken = '';
  user.tokenExpiration = null;

  await user.save();
};
