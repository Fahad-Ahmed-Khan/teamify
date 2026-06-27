/** @format */

import { NextFunction, Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import {
  changedPasswordService,
  forgetPasswordService,
  loginUserService,
  registerUserService,
  resetPasswordService,
} from '../services/auth.services';
import {
  accessTokenOptions,
  generateJwtToken,
  generateUserSignedInAccessToken,
  generateUserSignedInRefreshToken,
  refreshTokenOptions,
} from '../utils/authUtils';
import jwt from 'jsonwebtoken';
import config from '../config/config';

export const registerUser = asyncHandler(
  async (req: Request, res: Response) => {
    const { fullName, email, password, confirmPassword, phoneNo, role } =
      req.body as {
        fullName: string;
        email: string;
        password: string;
        confirmPassword: string;
        phoneNo: string;
        role: string;
      };

    // Validate the request body
    if (
      !fullName ||
      !email ||
      !password ||
      !confirmPassword ||
      !phoneNo ||
      !role
    ) {
      throw new ErrorHandler('All fields are required', 400);
    }

    if (password != confirmPassword) {
      throw new ErrorHandler('Password and confirm password do not match', 404);
    }

    if (password.length < 6) {
      throw new ErrorHandler(
        'Password must be at least 6 characters long',
        404,
      );
    }

    const user = await registerUserService({
      fullName,
      email,
      password,
      phoneNo,
      role,
    });

    res.status(201).json({
      message: 'User registered successfully',
      data: user,
    });
  },
);

export const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body as { email: string; password: string };

  if (email === '' || password === '') {
    throw new ErrorHandler('Email and password are required', 400);
  }

  const { user } = await loginUserService(email, password);

  user.password = '';

  generateJwtToken(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    res,
  );

  res.status(200).json({
    message: 'User is login successfully',
    data: {
      user,
    },
  });
});

export const logoutUser = (_req: Request, res: Response) => {
  res.cookie('user_access_token', '', { maxAge: 1 });
  res.cookie('user_refresh_token', '', { maxAge: 1 });

  res.status(200).json({
    message: 'Logout successfully',
  });
};

export const changedPassword = asyncHandler(
  async (req: Request, res: Response) => {
    const { currentPassword, newPassword, confirmPassword } = req.body as {
      currentPassword: string;
      newPassword: string;
      confirmPassword: string;
    };

    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    if (
      currentPassword === '' ||
      newPassword === '' ||
      confirmPassword === ''
    ) {
      throw new ErrorHandler('All fields are required', 400);
    }

    if (newPassword === '' || confirmPassword === '') {
      throw new ErrorHandler(
        'Confirm password must be match with new password',
        400,
      );
    }

    await changedPasswordService(req.user.id, currentPassword, newPassword);

    res.status(200).json({
      message: 'Password updated successfully',
    });
  },
);

export const refreshToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // Fetch the refresh token from cookies
  const refreshToken = req.cookies?.user_refresh_token as string | undefined;

  if (!refreshToken) {
    return next(new ErrorHandler('Unauthorized', 401));
  }

  const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET) as {
    user: {
      id: string;
      email: string;
      role: string;
    };
  };

  if (!decoded || !decoded.user) {
    return next(new ErrorHandler('Forbidden', 403));
  }

  const { user } = decoded;

  if (!user) {
    return next(new ErrorHandler('Could not refresh token', 400));
  }

  const accessToken = generateUserSignedInAccessToken(user);
  const newRefreshToken = generateUserSignedInRefreshToken(user);

  // // only set secure true in production
  if (config.ENV === 'production') {
    accessTokenOptions.secure = true;
  }

  res.cookie('user_access_token', accessToken, accessTokenOptions);
  res.cookie('user_refresh_token', newRefreshToken, refreshTokenOptions);

  res.status(200).json({
    success: true,
  });
};

export const handleForgetPassword = asyncHandler(
  async (req: Request, res: Response) => {
    const { email } = req.body as {
      email: string;
    };
    await forgetPasswordService(email);

    res.status(200).json({
      message: 'Password reset email sent',
    });
  },
);

export const handleResetPassword = asyncHandler(
  async (req: Request, res: Response) => {
    const { token, newPassword } = req.body as {
      token: string;
      newPassword: string;
    };
    await resetPasswordService(newPassword, token);
    res.status(200).json({
      message: 'Password reset sucessfully',
    });
  },
);
