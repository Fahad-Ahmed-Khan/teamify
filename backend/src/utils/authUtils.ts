/** @format */

import jwt from 'jsonwebtoken';
import config from '../config/config';
import { Response } from 'express';

interface UserPayload {
  id: string;
  email: string;
  role: string;
}

export const accessTokenExpire = parseInt(config.ACCESS_TOKEN_EXPIRE, 10);
export const refreshTokenExpire = parseInt(config.REFRESH_TOKEN_EXPIRE, 10);

export const generateUserSignedInAccessToken = (user: UserPayload) => {
  const token = jwt.sign({ user }, config.ACCESS_TOKEN_SECRET, {
    expiresIn: accessTokenExpire,
  });
  return token;
};

export const generateUserSignedInRefreshToken = (user: UserPayload) => {
  const token = jwt.sign({ user }, config.REFRESH_TOKEN_SECRET, {
    expiresIn: refreshTokenExpire,
  });
  return token;
};

export const accessTokenOptions = {
  expires: new Date(Date.now() + accessTokenExpire * 1000),
  maxAge: accessTokenExpire * 1000,
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: false,
};

export const refreshTokenOptions = {
  expires: new Date(Date.now() + refreshTokenExpire * 1000),
  maxAge: refreshTokenExpire * 1000,
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: false,
};

export const generateJwtToken = (user: UserPayload, res: Response) => {
  const accessToken = generateUserSignedInAccessToken(user);
  const refreshToken = generateUserSignedInRefreshToken(user);

  if (config.ENV === 'production') {
    accessTokenOptions.secure = true;
  }

  res.cookie('user_access_token', accessToken, accessTokenOptions);
  res.cookie('user_refresh_token', refreshToken, refreshTokenOptions);
};
